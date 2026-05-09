"use client";

import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from "recharts";
import {
  Zap, Target, CheckSquare, Dumbbell, DollarSign, TrendingUp,
  Brain, AlertTriangle, Flame, Trophy, ArrowRight, Activity
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatCurrency, getScoreColor, getScoreLabel } from "@/lib/utils";

interface DashboardData {
  dailyScore: number;
  streak: number;
  totalXP: number;
  level: number;
  levelTitle: string;
  xpProgress: number;
  xpCurrentLevel: number;
  xpRequiredLevel: number;
  overseerMessage: string;
  topMissions: Array<{ id: string; title: string; priority: string; category: string; xpReward: number }>;
  habitCompletion: number;
  totalHabits: number;
  completedHabits: number;
  fitnessToday: boolean;
  monthlyRevenue: number;
  weeklyScores: Array<{ day: string; score: number }>;
  weeklyXP: Array<{ day: string; xp: number }>;
}

const fadeIn = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.07 } },
};

const priorityColors: Record<string, string> = {
  CRITICAL: "text-red-400 bg-red-400/10 border-red-400/20",
  HIGH: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  MEDIUM: "text-gold-DEFAULT bg-gold-DEFAULT/10 border-gold-DEFAULT/20",
  LOW: "text-slate-400 bg-slate-400/10 border-slate-400/20",
};

export function DashboardClient({ data, userName }: { data: DashboardData; userName: string }) {
  const scoreColor = getScoreColor(data.dailyScore);
  const scoreLabel = getScoreLabel(data.dailyScore);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div {...fadeIn} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Mission Control
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="status-indicator bg-emerald-400" />
          <span className="text-xs text-slate-400">Systems Online</span>
        </div>
      </motion.div>

      {/* Top Stats Row */}
      <motion.div variants={stagger} initial="initial" animate="animate" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Daily Score */}
        <motion.div variants={fadeIn}>
          <Card className="stat-card relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gold-DEFAULT/5 rounded-full -translate-y-4 translate-x-4" />
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Discipline Score</span>
                <Activity className="w-4 h-4 text-slate-600" />
              </div>
              <div className={cn("text-4xl font-black", scoreColor)}>{data.dailyScore}<span className="text-lg ml-0.5">%</span></div>
              <div className="flex items-center gap-2">
                <Progress value={data.dailyScore} className="h-1.5 flex-1" />
                <span className="text-xs text-slate-500">{scoreLabel}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Level / XP */}
        <motion.div variants={fadeIn}>
          <Card className="stat-card">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Operator Level</span>
                <Trophy className="w-4 h-4 text-gold-DEFAULT" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-gold-DEFAULT">{data.level}</span>
                <span className="text-sm text-slate-400 font-medium">{data.levelTitle}</span>
              </div>
              <div className="space-y-1">
                <Progress value={data.xpProgress} className="h-1.5" />
                <div className="flex justify-between text-[10px] text-slate-600">
                  <span>{data.xpCurrentLevel.toLocaleString()} XP</span>
                  <span>{data.xpRequiredLevel.toLocaleString()} XP</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Habits */}
        <motion.div variants={fadeIn}>
          <Card className="stat-card">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Habits Today</span>
                <CheckSquare className="w-4 h-4 text-slate-600" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className={cn("text-4xl font-black", data.habitCompletion >= 80 ? "text-emerald-400" : data.habitCompletion >= 50 ? "text-gold-DEFAULT" : "text-red-400")}>
                  {data.completedHabits}
                </span>
                <span className="text-lg text-slate-500">/{data.totalHabits}</span>
              </div>
              <div className="space-y-1">
                <Progress value={data.habitCompletion} className="h-1.5" />
                <span className="text-[10px] text-slate-600">{data.habitCompletion}% complete</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Revenue */}
        <motion.div variants={fadeIn}>
          <Card className="stat-card">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Revenue Pulse</span>
                <DollarSign className="w-4 h-4 text-slate-600" />
              </div>
              <div className="text-4xl font-black text-white">{formatCurrency(data.monthlyRevenue)}</div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                <span className="text-xs text-slate-500">This month</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      {/* Middle Row: Overseer + Missions */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Overseer Message */}
        <motion.div variants={fadeIn} initial="initial" animate="animate" className="lg:col-span-2">
          <Card className="glass-card-gold h-full">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-gold-DEFAULT/20 flex items-center justify-center">
                    <Brain className="w-3.5 h-3.5 text-gold-DEFAULT" />
                  </div>
                  <CardTitle className="text-sm">Overseer Review</CardTitle>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="status-indicator bg-gold-DEFAULT" />
                  <span className="text-[10px] text-gold-DEFAULT/70 font-medium">AI ACTIVE</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-300 leading-relaxed italic border-l-2 border-gold-DEFAULT/40 pl-3">
                "{data.overseerMessage}"
              </p>
              <div className="mt-4 flex gap-2">
                <Link href="/overseer">
                  <Button variant="outline-gold" size="sm">
                    Full Review <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>
                <Link href="/overseer">
                  <Button variant="ghost" size="sm" className="text-slate-400">
                    Call Me Out
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Missions */}
        <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.1 }}>
          <Card className="h-full">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-gold-DEFAULT" />
                  <CardTitle className="text-sm">Today's Missions</CardTitle>
                </div>
                <Link href="/missions">
                  <span className="text-xs text-gold-DEFAULT hover:text-gold-light transition-colors">View all →</span>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {data.topMissions.length > 0 ? (
                data.topMissions.map((mission, i) => (
                  <motion.div
                    key={mission.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i }}
                    className="flex items-start gap-3 p-2.5 rounded-lg bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <div className={cn("mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold border flex-shrink-0", priorityColors[mission.priority])}>
                      {mission.priority === "CRITICAL" ? "!" : mission.priority.slice(0, 1)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium truncate">{mission.title}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">+{mission.xpReward} XP</p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-6">
                  <Target className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">No active missions</p>
                  <Link href="/missions">
                    <Button variant="outline-gold" size="sm" className="mt-3">
                      Add Mission
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Weekly Score Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Weekly Execution Score</CardTitle>
                <Badge variant="default" className="text-[10px]">7 Days</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={data.weeklyScores} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="score" stroke="#F59E0B" strokeWidth={2} fill="url(#scoreGrad)" name="score" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Weekly XP Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">XP Earned This Week</CardTitle>
                <div className="flex items-center gap-1.5">
                  <Zap className="w-3 h-3 text-gold-DEFAULT" />
                  <span className="text-xs text-gold-DEFAULT font-bold">
                    {data.weeklyXP.reduce((sum, d) => sum + d.xp, 0)} XP
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={data.weeklyXP} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="xp" fill="#F59E0B" radius={[4, 4, 0, 0]} opacity={0.8} name="xp" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Row: Status Cards */}
      <motion.div
        variants={stagger}
        initial="initial"
        animate="animate"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {/* Fitness */}
        <motion.div variants={fadeIn}>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Dumbbell className="w-4 h-4 text-gold-DEFAULT" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Fitness</span>
            </div>
            <div className={cn("text-lg font-bold", data.fitnessToday ? "text-emerald-400" : "text-red-400")}>
              {data.fitnessToday ? "Logged" : "Not Logged"}
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <div className={cn("status-indicator", data.fitnessToday ? "bg-emerald-400" : "bg-red-400")} />
              <span className="text-[10px] text-slate-500">{data.fitnessToday ? "Workout complete" : "Log your workout"}</span>
            </div>
            <Link href="/fitness">
              <Button variant="ghost" size="sm" className="mt-3 w-full text-xs h-7">
                {data.fitnessToday ? "View Log" : "Log Workout"}
              </Button>
            </Link>
          </Card>
        </motion.div>

        {/* Habits Summary */}
        <motion.div variants={fadeIn}>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Streak</span>
            </div>
            <div className="text-3xl font-black text-orange-400">{data.streak}<span className="text-base ml-0.5">🔥</span></div>
            <div className="text-[10px] text-slate-500 mt-1">Day streak</div>
            <Link href="/habits">
              <Button variant="ghost" size="sm" className="mt-3 w-full text-xs h-7">View Habits</Button>
            </Link>
          </Card>
        </motion.div>

        {/* Weak Points */}
        <motion.div variants={fadeIn}>
          <Card className="p-4 border-orange-500/10 bg-orange-500/3">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-semibold text-orange-400/70 uppercase tracking-wider">Weak Point</span>
            </div>
            <div className="text-sm font-semibold text-orange-300">
              {data.habitCompletion < 50 ? "Habit Execution" : data.fitnessToday === false ? "Fitness Gap" : "Looking Good"}
            </div>
            <div className="text-[10px] text-slate-500 mt-1">
              {data.habitCompletion < 50 ? `${100 - data.habitCompletion}% habits missed` : data.fitnessToday === false ? "No workout logged" : "Keep executing"}
            </div>
          </Card>
        </motion.div>

        {/* Total XP */}
        <motion.div variants={fadeIn}>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-gold-DEFAULT" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total XP</span>
            </div>
            <div className="text-3xl font-black text-gold-DEFAULT">{data.totalXP.toLocaleString()}</div>
            <div className="text-[10px] text-slate-500 mt-1">Lifetime XP earned</div>
            <Link href="/analytics">
              <Button variant="ghost" size="sm" className="mt-3 w-full text-xs h-7">Analytics</Button>
            </Link>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );

}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-navy-800 border border-white/10 rounded-lg p-2 text-xs shadow-xl">
        <p className="text-slate-400">{label}</p>
        <p className="text-gold-DEFAULT font-bold">{payload[0].value}{payload[0].name === "score" ? "%" : " XP"}</p>
      </div>
    );
  }
  return null;
}
