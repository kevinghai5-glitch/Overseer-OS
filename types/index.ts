import type { User, Subscription, Mission, Habit, HabitLog, FitnessLog, MoneyEntry, BusinessProject, BusinessMetric, DailyScore, XPEvent } from "@prisma/client";

export type { User, Subscription, Mission, Habit, HabitLog, FitnessLog, MoneyEntry, BusinessProject, BusinessMetric, DailyScore, XPEvent };

export interface DashboardData {
  dailyScore: number;
  streak: number;
  totalXP: number;
  level: number;
  levelTitle: string;
  xpProgress: number;
  xpCurrentLevel: number;
  xpRequiredLevel: number;
  overseerMessage: string;
  topMissions: Mission[];
  habitCompletion: number;
  fitnessToday: boolean;
  monthlyRevenue: number;
  weeklyScores: { day: string; score: number }[];
  weeklyXP: { day: string; xp: number }[];
}

export interface UserWithSubscription extends User {
  subscription: Subscription | null;
}

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}
