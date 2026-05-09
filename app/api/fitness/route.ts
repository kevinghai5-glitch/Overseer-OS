import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { awardXP } from "@/lib/gamification";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get("limit") || "30");

  const logs = await prisma.fitnessLog.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" },
    take: limit,
  });

  return NextResponse.json({ logs });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await req.json();

  const log = await prisma.fitnessLog.create({
    data: {
      userId: session.user.id,
      date: data.date ? new Date(data.date) : new Date(new Date().toISOString().split("T")[0]),
      type: data.type || "STRENGTH",
      duration: data.duration,
      calories: data.calories,
      steps: data.steps,
      weight: data.weight,
      bodyFat: data.bodyFat,
      sleepHours: data.sleepHours,
      sleepQuality: data.sleepQuality,
      notes: data.notes,
      exercises: data.exercises,
    },
  });

  if (data.type !== "REST") {
    await awardXP(session.user.id, 30, "FITNESS_LOG", `Workout logged: ${data.type}`);
  }

  return NextResponse.json({ log }, { status: 201 });
}
