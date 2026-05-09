import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getTotalXP } from "@/lib/gamification";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [dailyScores, xpEvents, habitLogs, fitnessLogs, moneyEntries, totalXP] = await Promise.all([
    prisma.dailyScore.findMany({
      where: { userId: session.user.id, date: { gte: thirtyDaysAgo } },
      orderBy: { date: "asc" },
    }),
    prisma.xPEvent.findMany({
      where: { userId: session.user.id, createdAt: { gte: thirtyDaysAgo } },
      orderBy: { createdAt: "asc" },
    }),
    prisma.habitLog.findMany({
      where: { userId: session.user.id, date: { gte: new Date(thirtyDaysAgo.toISOString().split("T")[0]) } },
      include: { habit: { select: { name: true, category: true } } },
    }),
    prisma.fitnessLog.findMany({
      where: { userId: session.user.id, date: { gte: new Date(thirtyDaysAgo.toISOString().split("T")[0]) } },
      orderBy: { date: "asc" },
    }),
    prisma.moneyEntry.findMany({
      where: { userId: session.user.id, date: { gte: new Date(thirtyDaysAgo.toISOString().split("T")[0]) } },
      orderBy: { date: "asc" },
    }),
    getTotalXP(session.user.id),
  ]);

  // Calculate weekly XP
  const weeklyXP = xpEvents
    .filter((e) => new Date(e.createdAt) >= sevenDaysAgo)
    .reduce((sum, e) => sum + e.amount, 0);

  // Habit consistency
  const habitGroups = habitLogs.reduce((acc: Record<string, { total: number; completed: number }>, log) => {
    const key = log.habit.name;
    if (!acc[key]) acc[key] = { total: 0, completed: 0 };
    acc[key].total++;
    if (log.completed) acc[key].completed++;
    return acc;
  }, {});

  const habitConsistency = Object.entries(habitGroups).map(([name, data]) => ({
    name,
    consistency: Math.round((data.completed / data.total) * 100),
    completed: data.completed,
    total: data.total,
  })).sort((a, b) => b.consistency - a.consistency);

  // Monthly money data
  const monthlyMoney = moneyEntries.reduce((acc: Record<string, { income: number; expenses: number }>, entry) => {
    const month = new Date(entry.date).toLocaleDateString("en-US", { month: "short" });
    if (!acc[month]) acc[month] = { income: 0, expenses: 0 };
    if (entry.type === "INCOME") acc[month].income += entry.amount;
    if (entry.type === "EXPENSE") acc[month].expenses += entry.amount;
    return acc;
  }, {});

  return NextResponse.json({
    dailyScores: dailyScores.map(s => ({
      date: s.date,
      score: s.score,
      xpEarned: s.xpEarned,
    })),
    totalXP,
    weeklyXP,
    habitConsistency,
    fitnessLogs: fitnessLogs.length,
    monthlyMoney: Object.entries(monthlyMoney).map(([month, data]) => ({ month, ...data })),
  });
}
