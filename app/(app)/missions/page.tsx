"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target, Plus, CheckCircle2, Circle, Clock, Trash2,
  AlertTriangle, Zap, Filter, Loader2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface Mission {
  id: string;
  title: string;
  description?: string;
  category: string;
  priority: string;
  status: string;
  type: string;
  xpReward: number;
  deadline?: string;
  createdAt: string;
}

const priorityConfig: Record<string, { label: string; color: string; badge: string }> = {
  CRITICAL: { label: "Critical", color: "text-red-400", badge: "critical" },
  HIGH: { label: "High", color: "text-orange-400", badge: "warning" },
  MEDIUM: { label: "Medium", color: "text-gold-DEFAULT", badge: "default" },
  LOW: { label: "Low", color: "text-slate-400", badge: "secondary" },
};

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  NOT_STARTED: { label: "Not Started", color: "text-slate-400", icon: Circle },
  IN_PROGRESS: { label: "In Progress", color: "text-blue-400", icon: Clock },
  COMPLETED: { label: "Completed", color: "text-emerald-400", icon: CheckCircle2 },
  FAILED: { label: "Failed", color: "text-red-400", icon: AlertTriangle },
};

export default function MissionsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"ALL" | "DAILY" | "WEEKLY" | "LONGTERM">("ALL");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: "", description: "", category: "PERSONAL",
    priority: "MEDIUM", type: "DAILY", xpReward: "50", deadline: ""
  });

  useEffect(() => {
    fetchMissions();
  }, []);

  const fetchMissions = async () => {
    setLoading(true);
    const res = await fetch("/api/missions");
    const data = await res.json();
    setMissions(data.missions || []);
    setLoading(false);
  };

  const createMission = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/missions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setDialogOpen(false);
    setForm({ title: "", description: "", category: "PERSONAL", priority: "MEDIUM", type: "DAILY", xpReward: "50", deadline: "" });
    await fetchMissions();
    setSubmitting(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/missions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchMissions();
  };

  const deleteMission = async (id: string) => {
    await fetch(`/api/missions?id=${id}`, { method: "DELETE" });
    setMissions((prev) => prev.filter((m) => m.id !== id));
  };

  const filtered = filter === "ALL" ? missions : missions.filter((m) => m.type === filter);
  const completed = missions.filter((m) => m.status === "COMPLETED").length;
  const total = missions.length;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Target className="w-6 h-6 text-gold-DEFAULT" />
            Missions
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {completed}/{total} completed · {total > 0 ? Math.round((completed / total) * 100) : 0}% execution
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4" /> New Mission
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create Mission</DialogTitle>
            </DialogHeader>
            <form onSubmit={createMission} className="space-y-4 mt-2">
              <div>
                <Label>Mission Title</Label>
                <Input
                  placeholder="What needs to be done?"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required className="mt-1.5"
                />
              </div>
              <div>
                <Label>Description (optional)</Label>
                <Textarea
                  placeholder="Details, context, success criteria..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1.5 h-20"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["FITNESS","MONEY","BUSINESS","SCHOOL","PERSONAL","HEALTH"].map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Priority</Label>
                  <Select value={form.priority} onValueChange={(v) => setForm({ ...form, priority: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["LOW","MEDIUM","HIGH","CRITICAL"].map(p => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Type</Label>
                  <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DAILY">Daily</SelectItem>
                      <SelectItem value="WEEKLY">Weekly</SelectItem>
                      <SelectItem value="LONGTERM">Long-term</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>XP Reward</Label>
                  <Input
                    type="number" min="10" max="500"
                    value={form.xpReward}
                    onChange={(e) => setForm({ ...form, xpReward: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
              </div>
              <div>
                <Label>Deadline (optional)</Label>
                <Input type="datetime-local" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="mt-1.5" />
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Mission"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total", value: total, color: "text-white" },
          { label: "Active", value: missions.filter(m => m.status === "IN_PROGRESS").length, color: "text-blue-400" },
          { label: "Completed", value: completed, color: "text-emerald-400" },
          { label: "Critical", value: missions.filter(m => m.priority === "CRITICAL" && m.status !== "COMPLETED").length, color: "text-red-400" },
        ].map((stat) => (
          <Card key={stat.label} className="p-4 text-center">
            <div className={cn("text-3xl font-black", stat.color)}>{stat.value}</div>
            <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{stat.label}</div>
          </Card>
        ))}
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(["ALL", "DAILY", "WEEKLY", "LONGTERM"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-1.5 rounded-lg text-xs font-semibold transition-all",
              filter === f
                ? "bg-gold-DEFAULT text-navy-900"
                : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
            )}
          >
            {f === "LONGTERM" ? "Long-term" : f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Missions List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-gold-DEFAULT" />
        </div>
      ) : filtered.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <Target className="w-12 h-12 text-slate-700 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No missions found</p>
          <p className="text-sm text-slate-600 mt-1">Create your first mission to start executing</p>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
          <AnimatePresence>
            {filtered.map((mission, i) => {
              const StatusIcon = statusConfig[mission.status]?.icon || Circle;
              const priority = priorityConfig[mission.priority];
              const status = statusConfig[mission.status];

              return (
                <motion.div
                  key={mission.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Card className={cn(
                    "p-4 transition-all hover:border-white/10",
                    mission.status === "COMPLETED" && "opacity-60"
                  )}>
                    <div className="flex items-start gap-4">
                      {/* Status Toggle */}
                      <button
                        onClick={() => updateStatus(mission.id, mission.status === "COMPLETED" ? "NOT_STARTED" : "COMPLETED")}
                        className={cn("mt-0.5 flex-shrink-0 transition-colors", status.color)}
                      >
                        <StatusIcon className="w-5 h-5" />
                      </button>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className={cn("font-semibold text-sm", mission.status === "COMPLETED" && "line-through text-slate-500")}>
                              {mission.title}
                            </h3>
                            {mission.description && (
                              <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{mission.description}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <Badge variant={priority?.badge as any || "secondary"} className="text-[9px]">
                              {priority?.label}
                            </Badge>
                            <div className="flex items-center gap-1 text-gold-DEFAULT">
                              <Zap className="w-3 h-3" />
                              <span className="text-[10px] font-bold">{mission.xpReward}</span>
                            </div>
                            <button
                              onClick={() => deleteMission(mission.id)}
                              className="text-slate-600 hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-[10px] text-slate-600 bg-white/3 rounded px-2 py-0.5">{mission.category}</span>
                          <span className="text-[10px] text-slate-600 bg-white/3 rounded px-2 py-0.5">{mission.type}</span>
                          {mission.status !== "COMPLETED" && (
                            <Select
                              value={mission.status}
                              onValueChange={(v) => updateStatus(mission.id, v)}
                            >
                              <SelectTrigger className="h-6 text-[10px] w-28 border-white/5 bg-white/3 py-0">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="NOT_STARTED">Not Started</SelectItem>
                                <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                                <SelectItem value="COMPLETED">Completed</SelectItem>
                                <SelectItem value="FAILED">Failed</SelectItem>
                              </SelectContent>
                            </Select>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
