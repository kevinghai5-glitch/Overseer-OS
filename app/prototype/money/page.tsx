"use client";

import { motion } from "framer-motion";
import { DollarSign, TrendingUp, TrendingDown, PiggyBank, CreditCard, Trash2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

const monthlyTrend = [
  { month: "Dec", income: 2800, expenses: 2200 },
  { month: "Jan", income: 3200, expenses: 2400 },
  { month: "Feb", income: 3800, expenses: 2300 },
  { month: "Mar", income: 4100, expenses: 2500 },
  { month: "Apr", income: 3600, expenses: 2200 },
  { month: "May", income: 4400, expenses: 2450 },
];

const entries = [
  { id: "1", type: "INCOME", category: "BUSINESS", amount: 2400, description: "Client project — web app", date: "May 5" },
  { id: "2", type: "INCOME", category: "BUSINESS", amount: 1200, description: "SaaS MRR — product subscriptions", date: "May 1" },
  { id: "3", type: "INCOME", category: "FREELANCE", amount: 800, description: "Consulting — strategy session", date: "Apr 28" },
  { id: "4", type: "EXPENSE", category: "HOUSING", amount: 1800, description: "Rent", date: "May 1" },
  { id: "5", type: "EXPENSE", category: "HEALTH", amount: 85, description: "Gym membership", date: "May 1" },
  { id: "6", type: "EXPENSE", category: "FOOD", amount: 180, description: "Groceries", date: "May 4" },
  { id: "7", type: "INVESTMENT", category: "INVESTMENTS", amount: 1000, description: "Index fund — VOO", date: "May 2" },
  { id: "8", type: "SAVINGS", category: "OTHER", amount: 500, description: "Emergency fund", date: "May 1" },
];

const subscriptions = [
  { name: "Notion", amount: 29 }, { name: "ChatGPT Plus", amount: 20 },
  { name: "Framer", amount: 49 }, { name: "Spotify", amount: 12 }, { name: "Gym", amount: 85 },
];

const typeConfig: Record<string, { color: string; sign: string; badgeClass: string }> = {
  INCOME: { color: "text-emerald-400", sign: "+", badgeClass: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
  EXPENSE: { color: "text-red-400", sign: "-", badgeClass: "text-red-400 bg-red-400/10 border-red-400/20" },
  INVESTMENT: { color: "text-blue-400", sign: "~", badgeClass: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
  SAVINGS: { color: "text-[#F59E0B]", sign: "+", badgeClass: "text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/20" },
};

export default function PrototypeMoneyPage() {
  const subTotal = subscriptions.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <DollarSign className="w-6 h-6 text-[#F59E0B]" /> Revenue Pulse
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">Net worth · Income · Expenses · Investments</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F59E0B] text-[#0B0F1A] text-sm font-semibold hover:bg-[#D97706] transition-colors">
          + Add Entry
        </button>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Monthly Income", value: "$4,400", icon: TrendingUp, color: "text-emerald-400" },
          { label: "Monthly Expenses", value: "$2,450", icon: TrendingDown, color: "text-red-400" },
          { label: "Savings", value: "$500", icon: PiggyBank, color: "text-[#F59E0B]" },
          { label: "Investments", value: "$1,000", icon: DollarSign, color: "text-blue-400" },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="glass-card p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 uppercase tracking-wider">{s.label}</span>
                <Icon className={cn("w-4 h-4", s.color)} />
              </div>
              <div className={cn("text-2xl font-black", s.color)}>{s.value}</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass-card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Income vs Expenses (6 Months)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="ig" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} /><stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", fontSize: "12px" }} />
              <Area type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2} fill="url(#ig)" name="Income" />
              <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} fill="url(#eg)" name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#F59E0B]" />
              <h3 className="text-sm font-semibold text-white">Subscriptions</h3>
            </div>
            <span className="text-sm font-bold text-red-400">${subTotal}/mo</span>
          </div>
          <div className="space-y-2">
            {subscriptions.map(s => (
              <div key={s.name} className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{s.name}</span>
                <span className="text-red-400 font-medium">${s.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Recent Transactions</h3>
        <div className="space-y-2">
          {entries.map((e, i) => {
            const cfg = typeConfig[e.type] || typeConfig.INCOME;
            return (
              <motion.div key={e.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded-full border", cfg.badgeClass)}>{e.type}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{e.description}</p>
                    <p className="text-[10px] text-slate-500">{e.date} · {e.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={cn("font-bold", cfg.color)}>{cfg.sign}${e.amount.toLocaleString()}</span>
                  <Trash2 className="w-3.5 h-3.5 text-slate-600 hover:text-red-400 cursor-pointer transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
