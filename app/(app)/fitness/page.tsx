"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Dumbbell, Plus, BarChart3, Loader2, Zap, Activity, Scale, Moon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

interface FitnessLog {
  id: string;
  date: string;
  type: string;
  duration?: number;
  calories?: number;
  steps?: number;
  weight?: number;
  sleepHours?: number;
  notes?: string;
}

const workoutTypes = ["STRENGTH", "CARDIO", "HIIT", "YOGA", "SPORTS", "REST", "OTHER"];
const typeColors: Record<string, string> = {
  STRENGTH: "text-red-400 bg-red-400/10 border-red-400/20",
  CARDIO: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  HIIT: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  YOGA: "text-purple-400 bg-purple-400/10 border-purple-400/20",
  SPORTS: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  REST: "text-slate-400 bg-slate-400/10 border-slate-400/20",
  OTHER: "text-gold-DEFAULT bg-gold-DEFAULT/10 border-gold-DEFAULT/20",
};

const integrations = [
  { name: "Apple Health", icon: "🍎", status: "coming_soon" },
  { name: "Whoop", icon: "⌚", status: "coming_soon" },
  { name: "Oura Ring", icon: "💍", status: "coming_soon" },
  { name: "Fitbit", icon: "📱", status: "coming_soon" },
];

export default function FitnessPage() {
  const [logs, setLogs] = useState<FitnessLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    type: "STRENGTH", duration: "", calories: "", steps: "",
    weight: "", sleepHours: "", notes: "", date: new Date().toISOString().split("T")[0]
  });

  useEffect(() => { fetchLogs(); }, []);

  const fetchLogs = async () => {
    setLoading(true);
    const res = await fetch("/api/fitness");
    const data = await res.json();
    setLogs(data.logs || []);
    setLoading(false);
  };

  const logWorkout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/fitness", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        duration: form.duration ? parseInt(form.duration) : null,
        calories: form.calories ? parseInt(form.calories) : null,
        steps: form.steps ? parseInt(form.steps) : null,
        weight: form.weight ? parseFloat(form.weight) : null,
        sleepHours: form.sleepHours ? parseFloat(form.sleepHours) : null,
      }),
    });
    setDialogOpen(false);
    await fetchLogs();
    setSubmitting(false);
  };

  // Build weekly chart data
  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split("T")[0];
    const log = logs.find((l) => new Date(l.date).toISOString().split("T")[0] === dateStr);
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      duration: log?.duration || 0,
      hasWorkout: !!log && log.type !== "REST",
    };
  });

  const thisWeekWorkouts = weeklyData.filter((d) => d.hasWorkout).length;
  const avgDuration = logs.slice(0, 7).reduce((sum, l) => sum + (l.duration || 0), 0) / Math.max(logs.slice(0, 7).length, 1);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Dumbbell className="w-6 h-6 text-gold-DEFAULT" />
            Fitness Command Center
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">Recovery Status · Strength Progress · Body Metrics</p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4" /> Log Workout</Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader><DialogTitle>Log Workout</DialogTitle></DialogHeader>
            <form onSubmit={logWorkout} className="space-y-4 mt-2">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Type</Label>
                  <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {workoutTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Date</Label>
                  <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label>Duration (min)</Label>
                  <Input type="number" placeholder="60" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label>Calories</Label>
                  <Input type="number" placeholder="400" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label>Steps</Label>
                  <Input type="number" placeholder="10000" value={form.steps} onChange={(e) => setForm({ ...form, steps: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label>Body Weight (lbs)</Label>
                  <Input type="number" step="0.1" placeholder="175" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label>Sleep Hours</Label>
                  <Input type="number" step="0.5" min="0" max="24" placeholder="7.5" value={form.sleepHours} onChange={(e) => setForm({ ...form, sleepHours: e.target.value })} className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label>Notes</Label>
                <Textarea placeholder="Exercises, PRs, how you felt..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="mt-1.5 h-20" />
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Log Workout +30 XP"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Stats Row */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "This Week", value: `${thisWeekWorkouts}/7`, sub: "workouts", icon: Dumbbell, color: "text-gold-DEFAULT" },
          { label: "Avg Duration", value: `${Math.round(avgDuration)}`, sub: "minutes", icon: Activity, color: "text-blue-400" },
          { label: "Total Logged", value: logs.length.toString(), sub: "workouts", icon: BarChart3, color: "text-emerald-400" },
          { label: "Last Weight", value: logs.find(l => l.weight)?.weight?.toString() || "--", sub: "lbs", icon: Scale, color: "text-orange-400" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</span>
                <Icon className={cn("w-4 h-4", stat.color)} />
              </div>
              <div className={cn("text-3xl font-black", stat.color)}>{stat.value}</div>
              <div className="text-xs text-slate-600 mt-0.5">{stat.sub}</div>
            </Card>
          );
        })}
      </motion.div>

      {/* Weekly Chart */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Weekly Workout Duration</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weeklyData} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", fontSize: "12px" }}
                  cursor={{ fill: "rgba(245,158,11,0.05)" }}
                />
                <Bar dataKey="duration" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Minutes" opacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Logs + Integrations */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Recent Logs */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Recent Workouts</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-gold-DEFAULT" /></div>
              ) : logs.length === 0 ? (
                <div className="text-center py-10">
                  <Dumbbell className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm">No workouts logged yet</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {logs.slice(0, 10).map((log, i) => (
                    <motion.div
                      key={log.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded-full border", typeColors[log.type] || typeColors.OTHER)}>
                          {log.type}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-white">
                            {new Date(log.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                          </p>
                          {log.notes && <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">{log.notes}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        {log.duration && <span>{log.duration}m</span>}
                        {log.calories && <span>{log.calories}cal</span>}
                        {log.weight && <span>{log.weight}lbs</span>}
                        {log.sleepHours && (
                          <div className="flex items-center gap-1">
                            <Moon className="w-3 h-3 text-indigo-400" />
                            <span className="text-indigo-400">{log.sleepHours}h</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Integrations */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Integrations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {integrations.map((int) => (
                <div key={int.name} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{int.icon}</span>
                    <span className="text-sm font-medium text-white">{int.name}</span>
                  </div>
                  <Badge variant="secondary" className="text-[9px]">Soon</Badge>
                </div>
              ))}
              <p className="text-[10px] text-slate-600 text-center pt-1">Integrations coming in next update</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
