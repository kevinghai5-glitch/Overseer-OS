"use client";

import { motion } from "framer-motion";
import { Dumbbell, Activity, BarChart3, Scale, Moon } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

const logs = [
  { id: "1", type: "STRENGTH", date: "Today", duration: 65, calories: 380, weight: 178.5, notes: "Chest + shoulders. Bench PR: 225lbs" },
  { id: "2", type: "CARDIO", date: "Yesterday", duration: 40, calories: 320, steps: 6500, sleepHours: 8, notes: "5km run" },
  { id: "3", type: "STRENGTH", date: "2 days ago", duration: 70, calories: 420, weight: 178, notes: "Back + biceps" },
  { id: "4", type: "HIIT", date: "3 days ago", duration: 35, calories: 410, notes: "Tabata intervals" },
  { id: "5", type: "REST", date: "4 days ago", sleepHours: 9, notes: "Active recovery" },
  { id: "6", type: "STRENGTH", date: "5 days ago", duration: 60, calories: 360, weight: 177.5 },
  { id: "7", type: "CARDIO", date: "6 days ago", duration: 45, calories: 340, steps: 8000 },
];

const weekly = [
  { day: "Mon", duration: 65 }, { day: "Tue", duration: 40 }, { day: "Wed", duration: 70 },
  { day: "Thu", duration: 35 }, { day: "Fri", duration: 0 }, { day: "Sat", duration: 60 }, { day: "Sun", duration: 45 },
];

const typeColors: Record<string, string> = {
  STRENGTH: "text-red-400 bg-red-400/10 border-red-400/20",
  CARDIO: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  HIIT: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  YOGA: "text-purple-400 bg-purple-400/10 border-purple-400/20",
  REST: "text-slate-400 bg-slate-400/10 border-slate-400/20",
};

const integrations = [
  { name: "Apple Health", icon: "🍎" }, { name: "Whoop", icon: "⌚" },
  { name: "Oura Ring", icon: "💍" }, { name: "Fitbit", icon: "📱" },
];

export default function PrototypeFitnessPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Dumbbell className="w-6 h-6 text-[#F59E0B]" /> Fitness Command Center
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">Recovery Status · Strength Progress · Body Metrics</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F59E0B] text-[#0B0F1A] text-sm font-semibold hover:bg-[#D97706] transition-colors">
          + Log Workout
        </button>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "This Week", value: "6/7", sub: "workouts", icon: Dumbbell, color: "text-[#F59E0B]" },
          { label: "Avg Duration", value: "51", sub: "minutes", icon: Activity, color: "text-blue-400" },
          { label: "Total Logged", value: "24", sub: "workouts", icon: BarChart3, color: "text-emerald-400" },
          { label: "Body Weight", value: "178.5", sub: "lbs", icon: Scale, color: "text-orange-400" },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="glass-card p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 uppercase tracking-wider">{s.label}</span>
                <Icon className={cn("w-4 h-4", s.color)} />
              </div>
              <div className={cn("text-3xl font-black", s.color)}>{s.value}</div>
              <div className="text-xs text-slate-600 mt-0.5">{s.sub}</div>
            </div>
          );
        })}
      </div>

      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Weekly Workout Duration</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={weekly} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
            <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", fontSize: "12px" }} cursor={{ fill: "rgba(245,158,11,0.05)" }} />
            <Bar dataKey="duration" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Minutes" opacity={0.8} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass-card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Recent Workouts</h3>
          <div className="space-y-2">
            {logs.map((log, i) => (
              <motion.div key={log.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
                <div className="flex items-center gap-3">
                  <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded-full border", typeColors[log.type] || typeColors.REST)}>{log.type}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{log.date}</p>
                    {log.notes && <p className="text-[10px] text-slate-500 mt-0.5">{log.notes}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  {log.duration && <span>{log.duration}m</span>}
                  {log.calories && <span>{log.calories}cal</span>}
                  {log.weight && <span>{log.weight}lbs</span>}
                  {log.sleepHours && <div className="flex items-center gap-1"><Moon className="w-3 h-3 text-indigo-400" /><span className="text-indigo-400">{log.sleepHours}h</span></div>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Integrations</h3>
          <div className="space-y-3">
            {integrations.map(int => (
              <div key={int.name} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{int.icon}</span>
                  <span className="text-sm font-medium text-white">{int.name}</span>
                </div>
                <span className="text-[9px] font-bold text-slate-400 bg-slate-400/10 border border-slate-400/20 rounded-full px-2 py-0.5">Soon</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
