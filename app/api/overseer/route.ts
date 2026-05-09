import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getOverseerResponse } from "@/lib/openai";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { message, type = "chat" } = await req.json();

  // Build context from user's recent data
  const [missions, habits, recentScore, habitLogs] = await Promise.all([
    prisma.mission.findMany({ where: { userId: session.user.id }, orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.habit.findMany({ where: { userId: session.user.id, isActive: true } }),
    prisma.dailyScore.findFirst({ where: { userId: session.user.id }, orderBy: { date: "desc" } }),
    prisma.habitLog.findMany({
      where: { userId: session.user.id, date: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } },
      include: { habit: true },
    }),
  ]);

  const completedHabits = habitLogs.filter((l) => l.completed).length;
  const totalHabitLogs = habitLogs.length;
  const habitRate = totalHabitLogs > 0 ? Math.round((completedHabits / totalHabitLogs) * 100) : 0;

  const context = `
User data summary:
- Today's execution score: ${recentScore?.score || 0}%
- Active missions: ${missions.length} (${missions.filter(m => m.status === "COMPLETED").length} completed)
- Active habits: ${habits.length}
- 7-day habit completion rate: ${habitRate}%
- Habit breakdown: ${habits.map(h => h.name).join(", ")}
- Recent missions: ${missions.slice(0, 5).map(m => `${m.title} (${m.status})`).join(", ")}
  `.trim();

  try {
    const response = await getOverseerResponse(message, context, type as any);

    // Save to history
    await prisma.overseerMessage.createMany({
      data: [
        { userId: session.user.id, role: "USER", content: message, type: type.toUpperCase() as any },
        { userId: session.user.id, role: "OVERSEER", content: response, type: type.toUpperCase() as any },
      ],
    });

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Overseer error:", error);
    return NextResponse.json({ error: "Failed to get Overseer response" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const messages = await prisma.overseerMessage.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "asc" },
    take: 50,
  });

  return NextResponse.json({ messages });
}
