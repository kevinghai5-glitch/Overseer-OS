import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { awardXP } from "@/lib/gamification";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const today = new Date(new Date().toISOString().split("T")[0]);

  const habits = await prisma.habit.findMany({
    where: { userId: session.user.id, isActive: true },
    include: {
      logs: {
        where: { date: today },
        take: 1,
      },
    },
    orderBy: { createdAt: "asc" },
  });

  return NextResponse.json({ habits });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await req.json();

  const habit = await prisma.habit.create({
    data: {
      userId: session.user.id,
      name: data.name,
      description: data.description,
      category: data.category || "MINDSET",
      xpReward: data.xpReward || 20,
      xpPenalty: data.xpPenalty || 10,
    },
  });

  return NextResponse.json({ habit }, { status: 201 });
}

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { habitId, completed, date } = await req.json();

  const habit = await prisma.habit.findFirst({
    where: { id: habitId, userId: session.user.id },
  });

  if (!habit) return NextResponse.json({ error: "Habit not found" }, { status: 404 });

  const logDate = date ? new Date(date) : new Date(new Date().toISOString().split("T")[0]);

  const log = await prisma.habitLog.upsert({
    where: { habitId_date: { habitId, date: logDate } },
    update: { completed },
    create: { userId: session.user.id, habitId, date: logDate, completed },
  });

  // Update streak
  if (completed) {
    const newStreak = habit.streak + 1;
    await prisma.habit.update({
      where: { id: habitId },
      data: {
        streak: newStreak,
        longestStreak: Math.max(habit.longestStreak, newStreak),
      },
    });
    await awardXP(session.user.id, habit.xpReward, "HABIT_COMPLETE", `Habit: ${habit.name}`);
  } else {
    await prisma.habit.update({ where: { id: habitId }, data: { streak: 0 } });
  }

  return NextResponse.json({ log });
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await prisma.habit.updateMany({ where: { id, userId: session.user.id }, data: { isActive: false } });
  return NextResponse.json({ success: true });
}
