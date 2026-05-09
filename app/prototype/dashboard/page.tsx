"use client";

import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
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
import { cn } from "@/lib/utils";

const weeklyScores = [
  { day: "Mon", score: 62 }, { day: "Tue", score: 78 }, { day: "Wed", score: 55 },
  { day: "Thu", score: 88 }, { day: "Fri", score: 71 }, { day: "Sat", score: 82 }, { day: "Sun", score: 65 },
];
const weeklyXP = [
  { day: "Mon", xp: 95 }, { day: "Tue", xp: 145 }, { day: "Wed", xp: 60 },
  { day: "Thu", xp: 210 }, { day: "Fri", xp: 130 }, { day: "Sat", xp: 170 }, { day: "Sun", xp: 110 },
];
const missions = [
  { id: "1", title: "Deep work session: product development", priority: "CRITICAL", xpReward: 100 },
  { id: "2", title: "Send 15 outreach messages", priority: "HIGH", xpReward: 75 },
  { id: "3", title: "Launch MVP to first 10 users", priority: "CRITICAL", xpReward: 200 },
];
const priorityColors: Record<string, string> = {
  CRITICAL: "text-red-400 bg-red-400/10 border-red-400/20",
  HIGH: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  MEDIUM: "text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/20",
};

const fadeIn = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4 } };
const stagger = { animate: { transition: { staggerChildren: 0.07 } } };

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0F1628] border border-white/10 rounded-lg p-2 text-xs shadow-xl">
      <p className="text-slate-400">{label}</p>
      <p className="text-[#F59E0B] font-bold">{payload[0].value}{payload[0].name === "score" ? "%" : " XP"}</p>
    </div>
  );
}

export default function PrototypeDashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div {...fadeIn} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Mission Control</h1>
          <p className="text-slate-400 text-sm mt-0.5">Thursday, May 8, 2026</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-slate-400">Systems Online</span>
        </div>
      </motion.div>

      {/* Top Stats */}
      <motion.div variants={stagger} initial="initial" animate="animate" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Score */}
        <motion.div variants={fadeIn}>
          <div className="glass-card p-5 relative overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.05) 0%, rgba(15,22,40,0.6) 60%)" }}>
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#F59E0B]/5 rounded-full -translate-y-4 translate-x-4" />
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Discipline Score</span>
                <Activity className="w-4 h-4 text-slate-600" />
              </div>
              <div className="text-4xl font-black text-[#F59E0B]">78<span className="text-lg ml-0.5">%</span></div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full progress-bar-gold" style={{ width: "78%" }} />
                </div>
                <span className="text-xs text-slate-500">Solid</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Level */}
        <motion.div variants={fadeIn}>
          <div className="glass-card p-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Operator Level</span>
                <Trophy className="w-4 h-4 text-[#F59E0B]" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-[#F59E0B]">7</span>
                <span className="text-sm text-slate-400 font-medium">Builder</span>
              </div>
              <div className="space-y-1">
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full progress-bar-gold" style={{ width: "62%" }} />
                </div>
                <div className="flex justify-between text-[10px] text-slate-600">
                  <span>3,240 XP</span><span>5,230 XP</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Habits */}
        <motion.div variants={fadeIn}>
          <div className="glass-card p-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Habits Today</span>
                <CheckSquare className="w-4 h-4 text-slate-600" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-[#F59E0B]">4</span>
                <span className="text-lg text-slate-500">/7</span>
              </div>
              <div className="space-y-1">
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full progress-bar-gold" style={{ width: "57%" }} />
                </div>
                <span className="text-[10px] text-slate-600">57% complete</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Revenue */}
        <motion.div variants={fadeIn}>
          <div className="glass-card p-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Revenue Pulse</span>
                <DollarSign className="w-4 h-4 text-slate-600" />
              </div>
              <div className="text-4xl font-black text-white">$4,400</div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                <span className="text-xs text-slate-500">This month</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Overseer + Missions */}
      <div className="grid lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="lg:col-span-2">
          <div className="glass-card-gold h-full p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#F59E0B]/20 flex items-center justify-center">
                  <Brain className="w-3.5 h-3.5 text-[#F59E0B]" />
                </div>
                <span className="text-sm font-semibold text-white">Overseer Review</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
                <span className="text-[10px] text-[#F59E0B]/70 font-medium">AI ACTIVE</span>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed italic border-l-2 border-[#F59E0B]/40 pl-3">
              "You're at 78% execution today. Workout logged — solid. Deep work was skipped again. That's the third time this week. Your business numbers won't move without focused time blocks. Fix that before the day closes."
            </p>
            <div className="mt-4 flex gap-2">
              <Link href="/prototype/overseer">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#F59E0B]/40 text-[#F59E0B] text-xs font-semibold hover:bg-[#F59E0B]/10 transition-colors">
                  Full Review <ArrowRight className="w-3 h-3" />
                </button>
              </Link>
              <Link href="/prototype/overseer">
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                  Call Me Out
                </button>
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="glass-card h-full p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#F59E0B]" />
                <span className="text-sm font-semibold text-white">Today's Missions</span>
              </div>
              <Link href="/prototype/missions">
                <span className="text-xs text-[#F59E0B] hover:text-yellow-300 transition-colors">View all →</span>
              </Link>
            </div>
            <div className="space-y-3">
              {missions.map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-start gap-3 p-2.5 rounded-lg bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
                >
                  <div className={cn("mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold border flex-shrink-0", priorityColors[m.priority])}>
                    {m.priority === "CRITICAL" ? "!" : "H"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium truncate">{m.title}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">+{m.xpReward} XP</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-white">Weekly Execution Score</span>
              <span className="text-[10px] font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full px-2.5 py-0.5">7 Days</span>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={weeklyScores} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                <defs>
                  <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="score" stroke="#F59E0B" strokeWidth={2} fill="url(#sg)" name="score" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-white">XP Earned This Week</span>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-[#F59E0B]" />
                <span className="text-xs text-[#F59E0B] font-bold">920 XP</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={weeklyXP} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="xp" fill="#F59E0B" radius={[4, 4, 0, 0]} opacity={0.8} name="xp" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Bottom Cards */}
      <motion.div variants={stagger} initial="initial" animate="animate" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div variants={fadeIn}>
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Dumbbell className="w-4 h-4 text-[#F59E0B]" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Fitness</span>
            </div>
            <div className="text-lg font-bold text-emerald-400">Logged ✓</div>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-2 h-2 rounded-full bg-emerald-400" style={{ animation: "pulse-dot 2s infinite" }} />
              <span className="text-[10px] text-slate-500">Strength · 65 min</span>
            </div>
            <Link href="/prototype/fitness">
              <button className="mt-3 w-full text-xs h-7 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">View Log</button>
            </Link>
          </div>
        </motion.div>

        <motion.div variants={fadeIn}>
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Streak</span>
            </div>
            <div className="text-3xl font-black text-orange-400">12 🔥</div>
            <div className="text-[10px] text-slate-500 mt-1">Day streak</div>
            <Link href="/prototype/habits">
              <button className="mt-3 w-full text-xs h-7 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">View Habits</button>
            </Link>
          </div>
        </motion.div>

        <motion.div variants={fadeIn}>
          <div className="glass-card p-4 border-orange-500/10" style={{ background: "rgba(249,115,22,0.03)" }}>
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-semibold text-orange-400/70 uppercase tracking-wider">Weak Point</span>
            </div>
            <div className="text-sm font-semibold text-orange-300">Deep Work Gap</div>
            <div className="text-[10px] text-slate-500 mt-1">0 focused sessions today</div>
          </div>
        </motion.div>

        <motion.div variants={fadeIn}>
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-[#F59E0B]" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total XP</span>
            </div>
            <div className="text-3xl font-black text-[#F59E0B]">3,240</div>
            <div className="text-[10px] text-slate-500 mt-1">Lifetime XP earned</div>
            <Link href="/prototype/analytics">
              <button className="mt-3 w-full text-xs h-7 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">Analytics</button>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
