"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, CheckCircle2, Circle, Clock, Zap, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const MISSIONS = [
  { id: "1", title: "Deep work session: product development", category: "BUSINESS", priority: "CRITICAL", status: "IN_PROGRESS", type: "DAILY", xpReward: 100 },
  { id: "2", title: "Complete morning workout routine", category: "FITNESS", priority: "HIGH", status: "COMPLETED", type: "DAILY", xpReward: 50 },
  { id: "3", title: "Send 15 outreach messages", category: "BUSINESS", priority: "HIGH", status: "NOT_STARTED", type: "DAILY", xpReward: 75 },
  { id: "4", title: "Write and publish 3 content pieces", category: "BUSINESS", priority: "HIGH", status: "IN_PROGRESS", type: "WEEKLY", xpReward: 100 },
  { id: "5", title: "Review and update financial tracking", category: "MONEY", priority: "MEDIUM", status: "NOT_STARTED", type: "WEEKLY", xpReward: 30 },
  { id: "6", title: "Launch MVP to first 10 users", category: "BUSINESS", priority: "CRITICAL", status: "IN_PROGRESS", type: "WEEKLY", xpReward: 200 },
  { id: "7", title: "Hit $10K MRR", category: "MONEY", priority: "CRITICAL", status: "IN_PROGRESS", type: "LONGTERM", xpReward: 500 },
  { id: "8", title: "Build 1000 email subscribers", category: "BUSINESS", priority: "HIGH", status: "IN_PROGRESS", type: "LONGTERM", xpReward: 300 },
];

const priorityColors: Record<string, string> = {
  CRITICAL: "text-red-400 bg-red-400/10 border-red-400/20",
  HIGH: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  MEDIUM: "text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/20",
  LOW: "text-slate-400 bg-slate-400/10 border-slate-400/20",
};

const statusIcons: Record<string, any> = {
  NOT_STARTED: Circle,
  IN_PROGRESS: Clock,
  COMPLETED: CheckCircle2,
  FAILED: AlertTriangle,
};

const statusColors: Record<string, string> = {
  NOT_STARTED: "text-slate-400",
  IN_PROGRESS: "text-blue-400",
  COMPLETED: "text-emerald-400",
  FAILED: "text-red-400",
};

export default function PrototypeMissionsPage() {
  const [filter, setFilter] = useState<"ALL" | "DAILY" | "WEEKLY" | "LONGTERM">("ALL");
  const [missions, setMissions] = useState(MISSIONS);

  const filtered = filter === "ALL" ? missions : missions.filter(m => m.type === filter);
  const completed = missions.filter(m => m.status === "COMPLETED").length;

  const toggleComplete = (id: string) => {
    setMissions(prev => prev.map(m => m.id === id
      ? { ...m, status: m.status === "COMPLETED" ? "NOT_STARTED" : "COMPLETED" }
      : m
    ));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Target className="w-6 h-6 text-[#F59E0B]" /> Missions
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">{completed}/{missions.length} completed · {Math.round((completed / missions.length) * 100)}% execution</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F59E0B] text-[#0B0F1A] text-sm font-semibold hover:bg-[#D97706] transition-colors">
          + New Mission
        </button>
      </motion.div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total", value: missions.length, color: "text-white" },
          { label: "Active", value: missions.filter(m => m.status === "IN_PROGRESS").length, color: "text-blue-400" },
          { label: "Completed", value: completed, color: "text-emerald-400" },
          { label: "Critical", value: missions.filter(m => m.priority === "CRITICAL" && m.status !== "COMPLETED").length, color: "text-red-400" },
        ].map(s => (
          <div key={s.label} className="glass-card p-4 text-center">
            <div className={cn("text-3xl font-black", s.color)}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {(["ALL", "DAILY", "WEEKLY", "LONGTERM"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={cn("px-4 py-1.5 rounded-lg text-xs font-semibold transition-all",
              filter === f ? "bg-[#F59E0B] text-[#0B0F1A]" : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white")}>
            {f === "LONGTERM" ? "Long-term" : f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((m, i) => {
            const StatusIcon = statusIcons[m.status];
            return (
              <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <div className={cn("glass-card p-4 transition-all hover:border-white/10", m.status === "COMPLETED" && "opacity-60")}>
                  <div className="flex items-start gap-4">
                    <button onClick={() => toggleComplete(m.id)} className={cn("mt-0.5 flex-shrink-0 transition-colors", statusColors[m.status])}>
                      <StatusIcon className="w-5 h-5" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className={cn("font-semibold text-sm", m.status === "COMPLETED" && "line-through text-slate-500")}>{m.title}</h3>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded-full border", priorityColors[m.priority])}>
                            {m.priority}
                          </span>
                          <div className="flex items-center gap-1 text-[#F59E0B]">
                            <Zap className="w-3 h-3" /><span className="text-[10px] font-bold">{m.xpReward}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] text-slate-600 bg-white/3 rounded px-2 py-0.5">{m.category}</span>
                        <span className="text-[10px] text-slate-600 bg-white/3 rounded px-2 py-0.5">{m.type}</span>
                        <span className={cn("text-[10px] font-medium", statusColors[m.status])}>{m.status.replace("_", " ")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
