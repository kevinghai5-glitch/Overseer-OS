"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckSquare, Plus, Flame, Zap, Target, Loader2, Trash2, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface Habit {
  id: string;
  name: string;
  description?: string;
  category: string;
  xpReward: number;
  xpPenalty: number;
  streak: number;
  longestStreak: number;
  logs: Array<{ completed: boolean; date: string }>;
}

const categoryColors: Record<string, string> = {
  FITNESS: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  MINDSET: "text-purple-400 bg-purple-400/10 border-purple-400/20",
  BUSINESS: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  HEALTH: "text-pink-400 bg-pink-400/10 border-pink-400/20",
  LEARNING: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  SOCIAL: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  FINANCE: "text-gold-DEFAULT bg-gold-DEFAULT/10 border-gold-DEFAULT/20",
};

const defaultHabits = [
  "Workout", "Deep work (90 min)", "Post content", "Outreach (10+)",
  "Read (30 min)", "Sleep before target", "No doomscrolling", "Cold shower"
];

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", category: "MINDSET", xpReward: "20" });

  useEffect(() => { fetchHabits(); }, []);

  const fetchHabits = async () => {
    setLoading(true);
    const res = await fetch("/api/habits");
    const data = await res.json();
    setHabits(data.habits || []);
    setLoading(false);
  };

  const createHabit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setDialogOpen(false);
    setForm({ name: "", description: "", category: "MINDSET", xpReward: "20" });
    await fetchHabits();
    setSubmitting(false);
  };

  const toggleHabit = async (habitId: string, currentCompleted: boolean) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === habitId
          ? { ...h, logs: [{ completed: !currentCompleted, date: new Date().toISOString() }] }
          : h
      )
    );
    await fetch("/api/habits", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ habitId, completed: !currentCompleted }),
    });
    fetchHabits();
  };

  const deleteHabit = async (id: string) => {
    await fetch(`/api/habits?id=${id}`, { method: "DELETE" });
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  const completed = habits.filter((h) => h.logs[0]?.completed).length;
  const total = habits.length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <CheckSquare className="w-6 h-6 text-gold-DEFAULT" />
            Habit System
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {completed}/{total} complete today · {completionRate}% consistency
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4" /> Add Habit</Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader><DialogTitle>Create Habit</DialogTitle></DialogHeader>
            <form onSubmit={createHabit} className="space-y-4 mt-2">
              <div>
                <Label>Habit Name</Label>
                <Input
                  placeholder="e.g. Daily workout, Read 30 min"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required className="mt-1.5"
                />
              </div>
              <div>
                <Label>Quick Add</Label>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {defaultHabits.map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setForm({ ...form, name: h })}
                      className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["FITNESS","MINDSET","BUSINESS","HEALTH","LEARNING","SOCIAL","FINANCE"].map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>XP Reward</Label>
                  <Input
                    type="number" min="5" max="100"
                    value={form.xpReward}
                    onChange={(e) => setForm({ ...form, xpReward: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Habit"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Daily Progress */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className={cn("p-5", completionRate >= 80 ? "glass-card-gold" : "glass-card")}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-white">Today's Habit Completion</span>
            <span className={cn("text-2xl font-black", completionRate >= 80 ? "text-gold-DEFAULT" : completionRate >= 50 ? "text-orange-400" : "text-red-400")}>
              {completionRate}%
            </span>
          </div>
          <Progress value={completionRate} className="h-2.5" />
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>{completed} completed</span>
            <span>{total - completed} remaining</span>
          </div>
        </Card>
      </motion.div>

      {/* Habits Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-gold-DEFAULT" />
        </div>
      ) : habits.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <CheckSquare className="w-12 h-12 text-slate-700 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No habits yet</p>
          <p className="text-sm text-slate-600 mt-1">Build your daily execution system</p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid gap-3 sm:grid-cols-2"
        >
          {habits.map((habit, i) => {
            const isCompleted = habit.logs[0]?.completed;
            const catColor = categoryColors[habit.category] || categoryColors.MINDSET;

            return (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className={cn(
                  "p-4 transition-all cursor-pointer hover:border-white/15",
                  isCompleted && "border-emerald-500/20 bg-emerald-500/3"
                )}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      {/* Checkbox */}
                      <button
                        onClick={() => toggleHabit(habit.id, isCompleted)}
                        className={cn(
                          "w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all",
                          isCompleted
                            ? "bg-emerald-500 border-emerald-500"
                            : "border-white/20 hover:border-gold-DEFAULT"
                        )}
                      >
                        {isCompleted && <Check className="w-3.5 h-3.5 text-white" />}
                      </button>

                      <div className="flex-1 min-w-0">
                        <p className={cn("font-semibold text-sm", isCompleted ? "text-emerald-400 line-through" : "text-white")}>
                          {habit.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded-full border", catColor)}>
                            {habit.category}
                          </span>
                          <div className="flex items-center gap-0.5 text-gold-DEFAULT">
                            <Zap className="w-2.5 h-2.5" />
                            <span className="text-[10px] font-bold">+{habit.xpReward}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 flex-shrink-0 ml-2">
                      {habit.streak > 0 && (
                        <div className="flex items-center gap-0.5">
                          <Flame className="w-3 h-3 text-orange-400" />
                          <span className="text-[10px] font-bold text-orange-400">{habit.streak}</span>
                        </div>
                      )}
                      <button
                        onClick={() => deleteHabit(habit.id)}
                        className="text-slate-700 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Streak bar */}
                  {habit.longestStreak > 0 && (
                    <div className="mt-3 space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-600">
                        <span>Streak: {habit.streak} days</span>
                        <span>Best: {habit.longestStreak}</span>
                      </div>
                      <Progress
                        value={habit.longestStreak > 0 ? (habit.streak / habit.longestStreak) * 100 : 0}
                        className="h-1"
                        indicatorClassName={isCompleted ? "bg-emerald-500" : "progress-bar-gold"}
                      />
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
