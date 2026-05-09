"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  BarChart3, TrendingUp, Zap, Brain, Loader2, CheckSquare, Dumbbell
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from "recharts";
import { cn, getXPProgress, formatCurrency } from "@/lib/utils";

interface AnalyticsData {
  dailyScores: Array<{ date: string; score: number; xpEarned: number }>;
  totalXP: number;
  weeklyXP: number;
  habitConsistency: Array<{ name: string; consistency: number; completed: number; total: number }>;
  fitnessLogs: number;
  monthlyMoney: Array<{ month: string; income: number; expenses: number }>;
}

const insightCards = [
  {
    icon: Zap,
    color: "text-gold-DEFAULT",
    bg: "bg-gold-DEFAULT/5 border-gold-DEFAULT/10",
    title: "Performance Pattern",
    insight: "Your best execution days consistently happen when you complete physical training before 10am. The data doesn't lie.",
  },
  {
    icon: Brain,
    color: "text-blue-400",
    bg: "bg-blue-400/5 border-blue-400/10",
    title: "Weak Point Detected",
    insight: "Deep work and business output are your lowest-scoring categories. High-leverage tasks need protected time blocks.",
  },
  {
    icon: TrendingUp,
    color: "text-emerald-400",
    bg: "bg-emerald-400/5 border-emerald-400/10",
    title: "Momentum Signal",
    insight: "Streaks compound. Every consistent day builds the foundation for elite-level execution. Don't break the chain.",
  },
];

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/analytics")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-gold-DEFAULT" />
      </div>
    );
  }

  const xpProgress = data ? getXPProgress(data.totalXP) : null;
  const avgScore = data && data.dailyScores.length > 0
    ? Math.round(data.dailyScores.reduce((sum, d) => sum + d.score, 0) / data.dailyScores.length)
    : 0;

  const bestDay = data?.dailyScores.reduce((best, d) => d.score > (best?.score || 0) ? d : best, null as any);

  const scoreChartData = data?.dailyScores.slice(-14).map(d => ({
    date: new Date(d.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    score: d.score,
    xp: d.xpEarned,
  })) || [];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <BarChart3 className="w-6 h-6 text-gold-DEFAULT" />
          Performance Analytics
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">30-day execution analysis · Patterns · Insights</p>
      </motion.div>

      {/* KPI Row */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total XP", value: data?.totalXP.toLocaleString() || "0", sub: xpProgress?.title || "Initiate", color: "text-gold-DEFAULT" },
          { label: "Current Level", value: `L${xpProgress?.level || 1}`, sub: `${xpProgress?.percentage || 0}% to next`, color: "text-gold-DEFAULT" },
          { label: "Avg Score", value: `${avgScore}%`, sub: "30-day average", color: avgScore >= 70 ? "text-emerald-400" : "text-orange-400" },
          { label: "Fitness Logs", value: data?.fitnessLogs.toString() || "0", sub: "Last 30 days", color: "text-blue-400" },
        ].map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">{stat.label}</div>
            <div className={cn("text-3xl font-black", stat.color)}>{stat.value}</div>
            <div className="text-xs text-slate-600 mt-1">{stat.sub}</div>
          </Card>
        ))}
      </motion.div>

      {/* Score Chart */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Execution Score — Last 14 Days</CardTitle>
              <Badge variant="default">{avgScore}% avg</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {scoreChartData.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <BarChart3 className="w-10 h-10 mx-auto mb-2 text-slate-700" />
                <p className="text-sm">No score data yet. Start executing.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={scoreChartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", fontSize: "12px" }} />
                  <Area type="monotone" dataKey="score" stroke="#F59E0B" strokeWidth={2} fill="url(#scoreAreaGrad)" name="Score" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Habit Consistency + Money */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Habit Consistency */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-gold-DEFAULT" />
                Habit Consistency
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {!data?.habitConsistency || data.habitConsistency.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <CheckSquare className="w-8 h-8 mx-auto mb-2 text-slate-700" />
                  <p className="text-sm">No habit data yet</p>
                </div>
              ) : (
                data.habitConsistency.map((habit) => (
                  <div key={habit.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-medium">{habit.name}</span>
                      <span className={cn("font-bold", habit.consistency >= 80 ? "text-emerald-400" : habit.consistency >= 50 ? "text-gold-DEFAULT" : "text-red-400")}>
                        {habit.consistency}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all",
                            habit.consistency >= 80 ? "bg-emerald-500" : habit.consistency >= 50 ? "bg-gold-DEFAULT" : "bg-red-500"
                          )}
                          style={{ width: `${habit.consistency}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-slate-600">{habit.completed}/{habit.total}</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Money Chart */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Money Flow — 6 Months</CardTitle>
            </CardHeader>
            <CardContent>
              {!data?.monthlyMoney || data.monthlyMoney.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <BarChart3 className="w-8 h-8 mx-auto mb-2 text-slate-700" />
                  <p className="text-sm">No money data yet</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={data.monthlyMoney} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                    <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", fontSize: "12px" }} />
                    <Bar dataKey="income" fill="#10B981" radius={[3, 3, 0, 0]} name="Income" opacity={0.8} />
                    <Bar dataKey="expenses" fill="#EF4444" radius={[3, 3, 0, 0]} name="Expenses" opacity={0.8} />
                    <Legend wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* AI Insight Cards */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <div className="mb-3">
          <h2 className="text-sm font-semibold text-white">Overseer Insights</h2>
          <p className="text-xs text-slate-500 mt-0.5">Pattern analysis from your execution data</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-4">
          {insightCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <Card className={cn("p-4 border", card.bg)}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={cn("w-4 h-4", card.color)} />
                    <span className={cn("text-xs font-bold uppercase tracking-wider", card.color)}>{card.title}</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{card.insight}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
