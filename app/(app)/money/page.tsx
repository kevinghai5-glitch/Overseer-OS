"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DollarSign, Plus, TrendingUp, TrendingDown, PiggyBank, Loader2, Trash2, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { cn, formatCurrency } from "@/lib/utils";

interface MoneyEntry {
  id: string;
  type: string;
  category: string;
  amount: number;
  description: string;
  date: string;
  recurring: boolean;
}

const typeConfig: Record<string, { color: string; bgColor: string; sign: string }> = {
  INCOME: { color: "text-emerald-400", bgColor: "bg-emerald-400/10 border-emerald-400/20", sign: "+" },
  EXPENSE: { color: "text-red-400", bgColor: "bg-red-400/10 border-red-400/20", sign: "-" },
  INVESTMENT: { color: "text-blue-400", bgColor: "bg-blue-400/10 border-blue-400/20", sign: "~" },
  SAVINGS: { color: "text-gold-DEFAULT", bgColor: "bg-gold-DEFAULT/10 border-gold-DEFAULT/20", sign: "+" },
  ASSET: { color: "text-purple-400", bgColor: "bg-purple-400/10 border-purple-400/20", sign: "+" },
  LIABILITY: { color: "text-orange-400", bgColor: "bg-orange-400/10 border-orange-400/20", sign: "-" },
};

const COLORS = ["#F59E0B", "#10B981", "#3B82F6", "#EF4444", "#8B5CF6", "#F97316"];

export default function MoneyPage() {
  const [entries, setEntries] = useState<MoneyEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    type: "INCOME", category: "BUSINESS", amount: "",
    description: "", date: new Date().toISOString().split("T")[0], recurring: false
  });

  useEffect(() => { fetchEntries(); }, []);

  const fetchEntries = async () => {
    setLoading(true);
    const res = await fetch("/api/money");
    const data = await res.json();
    setEntries(data.entries || []);
    setLoading(false);
  };

  const addEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/money", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setDialogOpen(false);
    setForm({ type: "INCOME", category: "BUSINESS", amount: "", description: "", date: new Date().toISOString().split("T")[0], recurring: false });
    await fetchEntries();
    setSubmitting(false);
  };

  const deleteEntry = async (id: string) => {
    await fetch(`/api/money?id=${id}`, { method: "DELETE" });
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  // Calculate summary stats
  const thisMonth = new Date();
  const monthStart = new Date(thisMonth.getFullYear(), thisMonth.getMonth(), 1);

  const monthlyIncome = entries
    .filter((e) => e.type === "INCOME" && new Date(e.date) >= monthStart)
    .reduce((sum, e) => sum + e.amount, 0);

  const monthlyExpenses = entries
    .filter((e) => e.type === "EXPENSE" && new Date(e.date) >= monthStart)
    .reduce((sum, e) => sum + e.amount, 0);

  const totalSavings = entries
    .filter((e) => e.type === "SAVINGS")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalInvestments = entries
    .filter((e) => e.type === "INVESTMENT")
    .reduce((sum, e) => sum + e.amount, 0);

  const netWorth = totalSavings + totalInvestments + monthlyIncome - monthlyExpenses;

  // Category breakdown for pie chart
  const expenseByCategory = entries
    .filter((e) => e.type === "EXPENSE")
    .reduce((acc: Record<string, number>, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});

  const pieData = Object.entries(expenseByCategory).map(([name, value]) => ({ name, value }));

  // Monthly trend
  const monthlyTrend = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - i));
    const monthName = date.toLocaleDateString("en-US", { month: "short" });
    const start = new Date(date.getFullYear(), date.getMonth(), 1);
    const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);

    const income = entries
      .filter((e) => e.type === "INCOME" && new Date(e.date) >= start && new Date(e.date) <= end)
      .reduce((sum, e) => sum + e.amount, 0);

    const expenses = entries
      .filter((e) => e.type === "EXPENSE" && new Date(e.date) >= start && new Date(e.date) <= end)
      .reduce((sum, e) => sum + e.amount, 0);

    return { month: monthName, income, expenses };
  });

  const subscriptions = entries.filter((e) => e.recurring && e.type === "EXPENSE");
  const monthlySubTotal = subscriptions.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <DollarSign className="w-6 h-6 text-gold-DEFAULT" />
            Revenue Pulse
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">Net worth · Income · Expenses · Investments</p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4" /> Add Entry</Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader><DialogTitle>Add Money Entry</DialogTitle></DialogHeader>
            <form onSubmit={addEntry} className="space-y-4 mt-2">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Type</Label>
                  <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["INCOME","EXPENSE","INVESTMENT","SAVINGS","ASSET","LIABILITY"].map(t => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["SALARY","BUSINESS","FREELANCE","INVESTMENTS","HOUSING","FOOD","TRANSPORT","SUBSCRIPTIONS","ENTERTAINMENT","HEALTH","EDUCATION","OTHER"].map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Amount ($)</Label>
                <Input type="number" step="0.01" min="0" placeholder="0.00" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required className="mt-1.5" />
              </div>
              <div>
                <Label>Description</Label>
                <Input placeholder="e.g. Client payment, Netflix subscription" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required className="mt-1.5" />
              </div>
              <div>
                <Label>Date</Label>
                <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="mt-1.5" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.recurring} onChange={(e) => setForm({ ...form, recurring: e.target.checked })} className="w-4 h-4 rounded border-white/20 bg-white/5" />
                <span className="text-sm text-slate-300">Recurring monthly</span>
              </label>
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Add Entry"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Stats Grid */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Monthly Income", value: formatCurrency(monthlyIncome), icon: TrendingUp, color: "text-emerald-400" },
          { label: "Monthly Expenses", value: formatCurrency(monthlyExpenses), icon: TrendingDown, color: "text-red-400" },
          { label: "Savings", value: formatCurrency(totalSavings), icon: PiggyBank, color: "text-gold-DEFAULT" },
          { label: "Investments", value: formatCurrency(totalInvestments), icon: DollarSign, color: "text-blue-400" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</span>
                <Icon className={cn("w-4 h-4", stat.color)} />
              </div>
              <div className={cn("text-2xl font-black", stat.color)}>{stat.value}</div>
            </Card>
          );
        })}
      </motion.div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Income vs Expenses chart */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Income vs Expenses (6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={monthlyTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", fontSize: "12px" }} />
                  <Area type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2} fill="url(#incomeGrad)" name="Income" />
                  <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} fill="url(#expenseGrad)" name="Expenses" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Subscriptions */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card className="h-full">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-gold-DEFAULT" />
                  Subscriptions
                </CardTitle>
                <span className="text-sm font-bold text-red-400">{formatCurrency(monthlySubTotal)}/mo</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {subscriptions.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">No subscriptions tracked</p>
              ) : (
                subscriptions.slice(0, 8).map((sub) => (
                  <div key={sub.id} className="flex items-center justify-between text-sm">
                    <span className="text-slate-300 truncate flex-1">{sub.description}</span>
                    <span className="text-red-400 font-medium ml-2 flex-shrink-0">{formatCurrency(sub.amount)}</span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Transactions List */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-gold-DEFAULT" /></div>
            ) : entries.length === 0 ? (
              <div className="text-center py-10">
                <DollarSign className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                <p className="text-slate-500 text-sm">No transactions yet. Start tracking your money.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {entries.slice(0, 15).map((entry, i) => {
                  const config = typeConfig[entry.type] || typeConfig.INCOME;
                  return (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded-full border", config.bgColor, config.color)}>
                          {entry.type}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-white">{entry.description}</p>
                          <p className="text-[10px] text-slate-500">
                            {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {entry.category}
                            {entry.recurring && " · Recurring"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={cn("font-bold", config.color)}>
                          {config.sign}{formatCurrency(entry.amount)}
                        </span>
                        <button onClick={() => deleteEntry(entry.id)} className="text-slate-600 hover:text-red-400 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
