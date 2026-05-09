"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Zap, Brain } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { cn } from "@/lib/utils";

const scores = [
  { date: "Apr 25", score: 55 }, { date: "Apr 26", score: 72 }, { date: "Apr 27", score: 68 },
  { date: "Apr 28", score: 88 }, { date: "Apr 29", score: 75 }, { date: "Apr 30", score: 82 },
  { date: "May 1", score: 62 }, { date: "May 2", score: 78 }, { date: "May 3", score: 55 },
  { date: "May 4", score: 88 }, { date: "May 5", score: 71 }, { date: "May 6", score: 82 },
  { date: "May 7", score: 65 }, { date: "May 8", score: 78 },
];

const money = [
  { month: "Dec", income: 2800, expenses: 2200 }, { month: "Jan", income: 3200, expenses: 2400 },
  { month: "Feb", income: 3800, expenses: 2300 }, { month: "Mar", income: 4100, expenses: 2500 },
  { month: "Apr", income: 3600, expenses: 2200 }, { month: "May", income: 4400, expenses: 2450 },
];

const habits = [
  { name: "Workout", consistency: 85 }, { name: "Read", consistency: 78 },
  { name: "Cold shower", consistency: 71 }, { name: "Post content", consistency: 64 },
  { name: "Deep work", consistency: 42 }, { name: "Outreach", consistency: 36 },
];

const insights = [
  { icon: Zap, color: "text-[#F59E0B]", bg: "bg-[#F59E0B]/5 border-[#F59E0B]/10", title: "Performance Pattern", text: "Your best execution days consistently happen when you complete physical training before 10am. The data doesn't lie." },
  { icon: Brain, color: "text-blue-400", bg: "bg-blue-400/5 border-blue-400/10", title: "Weak Point Detected", text: "Deep work and business output are your lowest-scoring categories. High-leverage tasks need protected time blocks." },
  { icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-400/5 border-emerald-400/10", title: "Momentum Signal", text: "Streaks compound. Every consistent day builds the foundation for elite-level execution. Don't break the chain." },
];

export default function PrototypeAnalyticsPage() {
  const avg = Math.round(scores.reduce((s, d) => s + d.score, 0) / scores.length);
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <BarChart3 className="w-6 h-6 text-[#F59E0B]" /> Performance Analytics
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">30-day execution analysis · Patterns · Insights</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total XP", value: "3,240", sub: "Builder", color: "text-[#F59E0B]" },
          { label: "Current Level", value: "L7", sub: "62% to next", color: "text-[#F59E0B]" },
          { label: "Avg Score", value: `${avg}%`, sub: "14-day average", color: avg >= 70 ? "text-emerald-400" : "text-orange-400" },
          { label: "Fitness Logs", value: "24", sub: "Last 30 days", color: "text-blue-400" },
        ].map(s => (
          <div key={s.label} className="glass-card p-4">
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">{s.label}</div>
            <div className={cn("text-3xl font-black", s.color)}>{s.value}</div>
            <div className="text-xs text-slate-600 mt-1">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Execution Score — Last 14 Days</h3>
          <span className="text-[10px] font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full px-2.5 py-0.5">{avg}% avg</span>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={scores} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="sag" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} /><stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
            <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", fontSize: "12px" }} />
            <Area type="monotone" dataKey="score" stroke="#F59E0B" strokeWidth={2} fill="url(#sag)" name="Score" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Habit Consistency</h3>
          <div className="space-y-3">
            {habits.map(h => (
              <div key={h.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">{h.name}</span>
                  <span className={cn("font-bold", h.consistency >= 80 ? "text-emerald-400" : h.consistency >= 50 ? "text-[#F59E0B]" : "text-red-400")}>
                    {h.consistency}%
                  </span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full transition-all", h.consistency >= 80 ? "bg-emerald-500" : h.consistency >= 50 ? "bg-[#F59E0B]" : "bg-red-500")}
                    style={{ width: `${h.consistency}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Money Flow — 6 Months</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={money} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", fontSize: "12px" }} />
              <Bar dataKey="income" fill="#10B981" radius={[3, 3, 0, 0]} name="Income" opacity={0.8} />
              <Bar dataKey="expenses" fill="#EF4444" radius={[3, 3, 0, 0]} name="Expenses" opacity={0.8} />
              <Legend wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Overseer Insights</h2>
        <div className="grid lg:grid-cols-3 gap-4">
          {insights.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}>
                <div className={cn("p-4 rounded-xl border", c.bg)}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={cn("w-4 h-4", c.color)} />
                    <span className={cn("text-xs font-bold uppercase tracking-wider", c.color)}>{c.title}</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{c.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
