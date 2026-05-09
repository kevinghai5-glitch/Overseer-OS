"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Briefcase, Plus, TrendingUp, Users, Mail, MessageSquare,
  FileText, ShoppingCart, Loader2, Trash2, ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { cn, formatCurrency } from "@/lib/utils";

interface Project {
  id: string;
  name: string;
  description?: string;
  status: string;
  revenue: number;
  target?: number;
  metrics: Metric[];
}

interface Metric {
  id: string;
  type: string;
  value: number;
  note?: string;
  date: string;
}

const metricConfig: Record<string, { label: string; icon: any; color: string }> = {
  REVENUE: { label: "Revenue", icon: TrendingUp, color: "text-emerald-400" },
  LEADS: { label: "Leads", icon: Users, color: "text-blue-400" },
  OUTREACH_DMS: { label: "DMs Sent", icon: MessageSquare, color: "text-purple-400" },
  OUTREACH_EMAILS: { label: "Emails Sent", icon: Mail, color: "text-orange-400" },
  CONTENT_POSTS: { label: "Posts", icon: FileText, color: "text-gold-DEFAULT" },
  SALES_CALLS: { label: "Sales Calls", icon: Users, color: "text-pink-400" },
  ORDERS: { label: "Orders", icon: ShoppingCart, color: "text-emerald-400" },
  CLIENTS: { label: "Clients", icon: Users, color: "text-blue-400" },
};

export default function BusinessPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [weeklyMetrics, setWeeklyMetrics] = useState<Metric[]>([]);
  const [loading, setLoading] = useState(true);
  const [projectDialog, setProjectDialog] = useState(false);
  const [metricDialog, setMetricDialog] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [projectForm, setProjectForm] = useState({ name: "", description: "", target: "" });
  const [metricForm, setMetricForm] = useState({ type: "REVENUE", value: "", note: "", projectId: "" });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    const res = await fetch("/api/business");
    const data = await res.json();
    setProjects(data.projects || []);
    setWeeklyMetrics(data.metrics || []);
    setLoading(false);
  };

  const createProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/business", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "project", ...projectForm }),
    });
    setProjectDialog(false);
    setProjectForm({ name: "", description: "", target: "" });
    await fetchData();
    setSubmitting(false);
  };

  const logMetric = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/business", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "metric", ...metricForm }),
    });
    setMetricDialog(false);
    setMetricForm({ type: "REVENUE", value: "", note: "", projectId: "" });
    await fetchData();
    setSubmitting(false);
  };

  // Weekly execution score
  const metricTypes = Object.keys(metricConfig);
  const weeklyByType = metricTypes.reduce((acc: Record<string, number>, type) => {
    acc[type] = weeklyMetrics.filter((m) => m.type === type).reduce((sum, m) => sum + m.value, 0);
    return acc;
  }, {});

  const totalRevenue = projects.reduce((sum, p) => sum + p.revenue, 0);
  const activeProjects = projects.filter((p) => p.status === "ACTIVE").length;

  const weeklyChartData = Object.entries(weeklyByType)
    .filter(([, v]) => v > 0)
    .map(([type, value]) => ({
      name: metricConfig[type]?.label || type,
      value,
    }));

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-gold-DEFAULT" />
            Business Operations
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">Projects · Revenue · Output Tracker</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={metricDialog} onOpenChange={setMetricDialog}>
            <DialogTrigger asChild>
              <Button variant="outline-gold"><Plus className="w-4 h-4" /> Log Activity</Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader><DialogTitle>Log Business Activity</DialogTitle></DialogHeader>
              <form onSubmit={logMetric} className="space-y-4 mt-2">
                <div>
                  <Label>Activity Type</Label>
                  <Select value={metricForm.type} onValueChange={(v) => setMetricForm({ ...metricForm, type: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(metricConfig).map(([key, config]) => (
                        <SelectItem key={key} value={key}>{config.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {projects.length > 0 && (
                  <div>
                    <Label>Project (optional)</Label>
                    <Select value={metricForm.projectId} onValueChange={(v) => setMetricForm({ ...metricForm, projectId: v })}>
                      <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select project" /></SelectTrigger>
                      <SelectContent>
                        {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <div>
                  <Label>Value</Label>
                  <Input type="number" step="0.01" placeholder="e.g. 500 for revenue, 10 for DMs" value={metricForm.value} onChange={(e) => setMetricForm({ ...metricForm, value: e.target.value })} required className="mt-1.5" />
                </div>
                <div>
                  <Label>Note (optional)</Label>
                  <Input placeholder="Context or details" value={metricForm.note} onChange={(e) => setMetricForm({ ...metricForm, note: e.target.value })} className="mt-1.5" />
                </div>
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Log +15 XP"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={projectDialog} onOpenChange={setProjectDialog}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4" /> New Project</Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader><DialogTitle>Create Project</DialogTitle></DialogHeader>
              <form onSubmit={createProject} className="space-y-4 mt-2">
                <div>
                  <Label>Project Name</Label>
                  <Input placeholder="e.g. SaaS Product, Consulting, Agency" value={projectForm.name} onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })} required className="mt-1.5" />
                </div>
                <div>
                  <Label>Description</Label>
                  <Input placeholder="What is this project?" value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label>Revenue Target ($)</Label>
                  <Input type="number" placeholder="10000" value={projectForm.target} onChange={(e) => setProjectForm({ ...projectForm, target: e.target.value })} className="mt-1.5" />
                </div>
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Project"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: formatCurrency(totalRevenue), color: "text-emerald-400" },
          { label: "Active Projects", value: activeProjects.toString(), color: "text-blue-400" },
          { label: "This Week DMs", value: weeklyByType.OUTREACH_DMS?.toString() || "0", color: "text-purple-400" },
          { label: "Content Posted", value: weeklyByType.CONTENT_POSTS?.toString() || "0", color: "text-gold-DEFAULT" },
        ].map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">{stat.label}</div>
            <div className={cn("text-3xl font-black", stat.color)}>{stat.value}</div>
          </Card>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Projects */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Active Projects</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-gold-DEFAULT" /></div>
              ) : projects.length === 0 ? (
                <div className="text-center py-10">
                  <Briefcase className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm">No projects yet. Create your first one.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {projects.map((project, i) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-4 rounded-xl bg-white/3 border border-white/5"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-white">{project.name}</h3>
                            <Badge variant={project.status === "ACTIVE" ? "success" : "secondary"} className="text-[9px]">
                              {project.status}
                            </Badge>
                          </div>
                          {project.description && <p className="text-xs text-slate-500 mt-0.5">{project.description}</p>}
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-emerald-400">{formatCurrency(project.revenue)}</div>
                          {project.target && <div className="text-[10px] text-slate-500">of {formatCurrency(project.target)}</div>}
                        </div>
                      </div>
                      {project.target && project.target > 0 && (
                        <div className="space-y-1">
                          <Progress value={Math.min((project.revenue / project.target) * 100, 100)} className="h-1.5" />
                          <div className="text-[10px] text-slate-600">{Math.round((project.revenue / project.target) * 100)}% to target</div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Weekly Output */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">This Week's Output</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(weeklyByType).map(([type, value]) => {
                if (!value) return null;
                const config = metricConfig[type];
                if (!config) return null;
                const Icon = config.icon;
                return (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className={cn("w-3.5 h-3.5", config.color)} />
                      <span className="text-sm text-slate-300">{config.label}</span>
                    </div>
                    <span className={cn("font-bold text-sm", config.color)}>
                      {type === "REVENUE" ? formatCurrency(value) : value}
                    </span>
                  </div>
                );
              })}
              {Object.values(weeklyByType).every(v => !v) && (
                <p className="text-xs text-slate-500 text-center py-4">No activity logged this week</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
