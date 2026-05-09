"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { motion } from "framer-motion";
import { Bell, ChevronDown, LogOut, Settings, User, Zap } from "lucide-react";
import { cn, getXPProgress } from "@/lib/utils";

interface TopBarProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
  totalXP?: number;
  dailyScore?: number;
}

export function TopBar({ user, totalXP = 0, dailyScore = 0 }: TopBarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const xp = getXPProgress(totalXP);

  const scoreColor = dailyScore >= 80 ? "text-emerald-400" : dailyScore >= 60 ? "text-gold-DEFAULT" : dailyScore >= 40 ? "text-orange-400" : "text-red-400";

  return (
    <header className="fixed top-0 left-[220px] right-0 h-14 bg-navy-900/90 backdrop-blur-xl border-b border-white/5 z-30 flex items-center justify-between px-6">
      {/* Left: Score indicator */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-slate-500">Today's Execution</span>
          <span className={cn("text-sm font-bold", scoreColor)}>{dailyScore}%</span>
        </div>
      </div>

      {/* Right: XP + User */}
      <div className="flex items-center gap-4">
        {/* XP Indicator */}
        <div className="hidden sm:flex items-center gap-2 bg-white/3 border border-white/5 rounded-lg px-3 py-1.5">
          <Zap className="w-3.5 h-3.5 text-gold-DEFAULT" />
          <span className="text-xs font-bold text-gold-DEFAULT">{xp.level}</span>
          <span className="text-xs text-slate-500">{xp.title}</span>
          <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full progress-bar-gold"
              style={{ width: `${xp.percentage}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-600">{xp.percentage}%</span>
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Bell className="w-4 h-4 text-slate-400" />
        </button>

        {/* User Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gold-DEFAULT/20 border border-gold-DEFAULT/30 flex items-center justify-center">
              {user.image ? (
                <img src={user.image} alt={user.name || ""} className="w-full h-full rounded-full object-cover" />
              ) : (
                <span className="text-xs font-bold text-gold-DEFAULT">
                  {user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "?"}
                </span>
              )}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-medium text-white leading-none">{user.name || "Operator"}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{user.email}</div>
            </div>
            <ChevronDown className="w-3 h-3 text-slate-500" />
          </button>

          {dropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="absolute right-0 top-full mt-2 w-44 bg-navy-800 border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
            >
              <div className="p-3 border-b border-white/5">
                <div className="text-xs font-medium text-white">{user.name || "Operator"}</div>
                <div className="text-[10px] text-slate-500 mt-0.5 truncate">{user.email}</div>
              </div>
              <div className="p-1">
                <a href="/settings" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-slate-300 hover:text-white transition-colors">
                  <Settings className="w-3.5 h-3.5" /> Settings
                </a>
                <a href="/billing" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-slate-300 hover:text-white transition-colors">
                  <User className="w-3.5 h-3.5" /> Billing
                </a>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-500/10 text-sm text-slate-300 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
}
