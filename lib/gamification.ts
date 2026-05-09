import { prisma } from "@/lib/db";

export async function awardXP(userId: string, amount: number, type: string, description: string) {
  await prisma.xPEvent.create({
    data: {
      userId,
      amount,
      type: type as any,
      description,
    },
  });
}

export async function getTotalXP(userId: string): Promise<number> {
  const result = await prisma.xPEvent.aggregate({
    where: { userId },
    _sum: { amount: true },
  });
  return result._sum.amount || 0;
}

export async function calculateDailyScore(userId: string, date: Date): Promise<number> {
  const dateStr = date.toISOString().split("T")[0];
  const startOfDay = new Date(dateStr);
  const endOfDay = new Date(dateStr);
  endOfDay.setDate(endOfDay.getDate() + 1);

  // Habit score (30%)
  const totalHabits = await prisma.habit.count({ where: { userId, isActive: true } });
  const completedHabits = await prisma.habitLog.count({
    where: { userId, date: startOfDay, completed: true },
  });
  const habitScore = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

  // Mission score (30%)
  const dailyMissions = await prisma.mission.count({
    where: { userId, type: "DAILY", createdAt: { gte: startOfDay, lt: endOfDay } },
  });
  const completedMissions = await prisma.mission.count({
    where: { userId, type: "DAILY", status: "COMPLETED", completedAt: { gte: startOfDay, lt: endOfDay } },
  });
  const missionScore = dailyMissions > 0 ? Math.round((completedMissions / dailyMissions) * 100) : 50;

  // Fitness score (20%)
  const fitnessLog = await prisma.fitnessLog.findFirst({
    where: { userId, date: startOfDay },
  });
  const fitnessScore = fitnessLog ? (fitnessLog.type === "REST" ? 60 : 100) : 0;

  // Business score (20%)
  const businessMetrics = await prisma.businessMetric.count({
    where: { userId, date: startOfDay },
  });
  const businessScore = businessMetrics > 0 ? 100 : 0;

  const totalScore = Math.round(
    habitScore * 0.3 + missionScore * 0.3 + fitnessScore * 0.2 + businessScore * 0.2
  );

  return Math.min(100, Math.max(0, totalScore));
}
