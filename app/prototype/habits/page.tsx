"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckSquare, Check, Flame, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const HABITS = [
  { id: "1", name: "Workout", category: "FITNESS", xpReward: 25, streak: 12, longestStreak: 21, done: true },
  { id: "2", name: "Deep work (90 min)", category: "BUSINESS", xpReward: 30, streak: 3, longestStreak: 14, done: true },
  { id: "3", name: "Post content", category: "BUSINESS", xpReward: 20, streak: 5, longestStreak: 10, done: true },
  { id: "4", name: "Read (30 min)", category: "LEARNING", xpReward: 15, streak: 7, longestStreak: 30, done: true },
  { id: "5", name: "Outreach (10+)", category: "BUSINESS", xpReward: 25, streak: 2, longestStreak: 8, done: false },
  { id: "6", name: "Sleep before midnight", category: "HEALTH", xpReward: 20, streak: 4, longestStreak: 15, done: false },
  { id: "7", name: "Cold shower", category: "MINDSET", xpReward: 10, streak: 9, longestStreak: 20, done: false },
];

const categoryColors: Record<string, string> = {
  FITNESS: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  MINDSET: "text-purple-400 bg-purple-400/10 border-purple-400/20",
  BUSINESS: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  HEALTH: "text-pink-400 bg-pink-400/10 border-pink-400/20",
  LEARNING: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  FINANCE: "text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/20",
};

export default function PrototypeHabitsPage() {
  const [habits, setHabits] = useState(HABITS);
  const completed = habits.filter(h => h.done).length;
  const rate = Math.round((completed / habits.length) * 100);

  const toggle = (id: string) => setHabits(prev => prev.map(h => h.id === id ? { ...h, done: !h.done } : h));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <CheckSquare className="w-6 h-6 text-[#F59E0B]" /> Habit System
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">{completed}/{habits.length} complete today · {rate}% consistency</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F59E0B] text-[#0B0F1A] text-sm font-semibold hover:bg-[#D97706] transition-colors">
          + Add Habit
        </button>
      </motion.div>

      {/* Progress bar */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className={cn("p-5 rounded-xl border", rate >= 80 ? "glass-card-gold" : "glass-card")}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-white">Today's Habit Completion</span>
            <span className={cn("text-2xl font-black", rate >= 80 ? "text-[#F59E0B]" : rate >= 50 ? "text-orange-400" : "text-red-400")}>{rate}%</span>
          </div>
          <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full progress-bar-gold transition-all duration-700" style={{ width: `${rate}%` }} />
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>{completed} completed</span><span>{habits.length - completed} remaining</span>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-3 sm:grid-cols-2">
        {habits.map((h, i) => {
          const cat = categoryColors[h.category] || categoryColors.MINDSET;
          return (
            <motion.div key={h.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <div className={cn("glass-card p-4 cursor-pointer hover:border-white/15 transition-all", h.done && "border-emerald-500/20")}
                style={h.done ? { background: "rgba(16,185,129,0.03)" } : {}}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <button onClick={() => toggle(h.id)}
                      className={cn("w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all",
                        h.done ? "bg-emerald-500 border-emerald-500" : "border-white/20 hover:border-[#F59E0B]")}>
                      {h.done && <Check className="w-3.5 h-3.5 text-white" />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={cn("font-semibold text-sm", h.done ? "text-emerald-400 line-through" : "text-white")}>{h.name}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded-full border", cat)}>{h.category}</span>
                        <div className="flex items-center gap-0.5 text-[#F59E0B]">
                          <Zap className="w-2.5 h-2.5" />
                          <span className="text-[10px] font-bold">+{h.xpReward}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {h.streak > 0 && (
                    <div className="flex items-center gap-0.5 flex-shrink-0">
                      <Flame className="w-3 h-3 text-orange-400" />
                      <span className="text-[10px] font-bold text-orange-400">{h.streak}</span>
                    </div>
                  )}
                </div>
                {h.longestStreak > 0 && (
                  <div className="mt-3 space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-600">
                      <span>Streak: {h.streak} days</span><span>Best: {h.longestStreak}</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full transition-all", h.done ? "bg-emerald-500" : "progress-bar-gold")}
                        style={{ width: `${(h.streak / h.longestStreak) * 100}%` }} />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
