"use client";

import { useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Zap, Bell, Settings, CreditCard, LogOut, X } from "lucide-react";
import { cn, getXPProgress } from "@/lib/utils";

interface MobileHeaderProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
  totalXP?: number;
  dailyScore?: number;
}

export function MobileHeader({ user, totalXP = 0, dailyScore = 0 }: MobileHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const xp = getXPProgress(totalXP);
  const scoreColor =
    dailyScore >= 80 ? "text-emerald-400" :
    dailyScore >= 60 ? "text-[#F59E0B]" :
    dailyScore >= 40 ? "text-orange-400" : "text-red-400";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#0B0F1A]/95 backdrop-blur-xl border-b border-white/5"
        style={{ paddingTop: "env(safe-area-inset-top)" }}>
        <div className="flex items-center justify-between px-4 h-14">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#F59E0B] flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-[#0B0F1A]" />
            </div>
            <span className="font-black text-white text-sm tracking-wide">OVERSEER</span>
          </div>

          {/* Center: score pill */}
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/8 rounded-full px-3 py-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] text-slate-400">Score</span>
            <span className={cn("text-[11px] font-bold", scoreColor)}>{dailyScore}%</span>
          </div>

          {/* Right: XP + avatar */}
          <button
            onClick={() => setMenuOpen(true)}
            className="flex items-center gap-2 touch-target"
          >
            <div className="flex items-center gap-1 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full px-2 py-0.5">
              <Zap className="w-3 h-3 text-[#F59E0B]" />
              <span className="text-[11px] font-bold text-[#F59E0B]">L{xp.level}</span>
            </div>
            <div className="w-7 h-7 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center">
              {user.image ? (
                <img src={user.image} alt="" className="w-full h-full rounded-full object-cover" />
              ) : (
                <span className="text-xs font-bold text-[#F59E0B]">
                  {user.name?.[0]?.toUpperCase() || "?"}
                </span>
              )}
            </div>
          </button>
        </div>
      </header>

      {/* Profile slide-up panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-[#0F1628] rounded-t-3xl border-t border-white/10"
              style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 80px)" }}
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 bg-white/20 rounded-full" />
              </div>

              {/* User info */}
              <div className="px-6 py-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center">
                    <span className="text-lg font-black text-[#F59E0B]">
                      {user.name?.[0]?.toUpperCase() || "?"}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-white">{user.name || "Operator"}</div>
                    <div className="text-xs text-slate-500">{user.email}</div>
                  </div>
                </div>
                {/* XP progress */}
                <div className="mt-4 p-3 rounded-xl bg-white/3 border border-white/5">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-400">Level {xp.level} · {xp.title}</span>
                    <span className="text-[#F59E0B] font-bold">{xp.percentage}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full progress-bar-gold transition-all" style={{ width: `${xp.percentage}%` }} />
                  </div>
                </div>
              </div>

              {/* Menu items */}
              <div className="px-4 py-3 space-y-1">
                <Link href="/settings" onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white/3 border border-white/5 active:bg-white/8">
                  <Settings className="w-5 h-5 text-slate-400" />
                  <span className="text-sm font-medium text-white">Settings</span>
                </Link>
                <Link href="/billing" onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white/3 border border-white/5 active:bg-white/8">
                  <CreditCard className="w-5 h-5 text-slate-400" />
                  <span className="text-sm font-medium text-white">Billing & Plans</span>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="w-full flex items-center gap-3 p-4 rounded-2xl bg-red-500/5 border border-red-500/10 active:bg-red-500/10"
                >
                  <LogOut className="w-5 h-5 text-red-400" />
                  <span className="text-sm font-medium text-red-400">Sign Out</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
