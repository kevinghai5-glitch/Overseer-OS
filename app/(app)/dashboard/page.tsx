import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { getTotalXP } from "@/lib/gamification";
import { getXPProgress, formatCurrency, getScoreColor, getScoreLabel } from "@/lib/utils";
import { DashboardClient } from "./dashboard-client";

async function getDashboardData(userId: string) {
  const today = new Date(new Date().toISOString().split("T")[0]);
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [
    todayScore,
    totalXP,
    topMissions,
    habits,
    habitLogs,
    fitnessToday,
    recentMoney,
    weeklyScores,
    xpEvents,
    overseerMessage,
  ] = await Promise.all([
    prisma.dailyScore.findFirst({ where: { userId, date: today } }),
    getTotalXP(userId),
    prisma.mission.findMany({
      where: { userId, type: "DAILY", status: { not: "COMPLETED" } },
      orderBy: { priority: "desc" },
      take: 3,
    }),
    prisma.habit.findMany({ where: { userId, isActive: true } }),
    prisma.habitLog.findMany({ where: { userId, date: today } }),
    prisma.fitnessLog.findFirst({ where: { userId, date: today } }),
    prisma.moneyEntry.findMany({
      where: { userId, type: "INCOME", date: { gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) } },
    }),
    prisma.dailyScore.findMany({
      where: { userId, date: { gte: new Date(sevenDaysAgo.toISOString().split("T")[0]) } },
      orderBy: { date: "asc" },
      take: 7,
    }),
    prisma.xPEvent.findMany({
      where: { userId, createdAt: { gte: sevenDaysAgo } },
      orderBy: { createdAt: "asc" },
    }),
    prisma.overseerMessage.findFirst({
      where: { userId, role: "OVERSEER" },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const xpProgress = getXPProgress(totalXP);
  const completedHabits = habitLogs.filter((l) => l.completed).length;
  const monthlyRevenue = recentMoney.reduce((sum, e) => sum + e.amount, 0);

  // Build weekly chart data
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weeklyChart = days.map((day, i) => {
    const date = new Date(sevenDaysAgo);
    date.setDate(date.getDate() + i + 1);
    const score = weeklyScores.find(
      (s) => new Date(s.date).toDateString() === date.toDateString()
    );
    return { day, score: score?.score || 0 };
  });

  // Weekly XP chart
  const weeklyXPChart = days.map((day, i) => {
    const date = new Date(sevenDaysAgo);
    date.setDate(date.getDate() + i + 1);
    const xp = xpEvents
      .filter((e) => new Date(e.createdAt).toDateString() === date.toDateString())
      .reduce((sum, e) => sum + e.amount, 0);
    return { day, xp };
  });

  return {
    dailyScore: todayScore?.score || 0,
    streak: 0, // would calculate from daily scores
    totalXP,
    level: xpProgress.level,
    levelTitle: xpProgress.title,
    xpProgress: xpProgress.percentage,
    xpCurrentLevel: xpProgress.currentXP,
    xpRequiredLevel: xpProgress.requiredXP,
    overseerMessage: overseerMessage?.content || "Your command center is ready. Log your first mission and start tracking your execution. The Overseer is watching.",
    topMissions,
    habitCompletion: habits.length > 0 ? Math.round((completedHabits / habits.length) * 100) : 0,
    totalHabits: habits.length,
    completedHabits,
    fitnessToday: !!fitnessToday,
    monthlyRevenue,
    weeklyScores: weeklyChart,
    weeklyXP: weeklyXPChart,
  };
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const data = await getDashboardData(session.user.id);

  return <DashboardClient data={data} userName={session.user.name || "Operator"} />;
}
