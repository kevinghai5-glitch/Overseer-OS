"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Zap, Brain, Target, CheckSquare, LayoutDashboard,
  MoreHorizontal, Dumbbell, DollarSign, Briefcase, BarChart3,
  Settings, CreditCard, LogOut, X
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import "../globals.css";
import { Providers } from "@/components/providers";

const primaryTabs = [
  { label: "Home", href: "/prototype/dashboard", icon: LayoutDashboard },
  { label: "Missions", href: "/prototype/missions", icon: Target },
  { label: "Overseer", href: "/prototype/overseer", icon: Brain, isCenter: true },
  { label: "Habits", href: "/prototype/habits", icon: CheckSquare },
  { label: "More", href: null, icon: MoreHorizontal },
];

const moreSections = [
  { label: "Fitness", href: "/prototype/fitness", icon: Dumbbell, color: "text-orange-400", bg: "bg-orange-400/10 border-orange-400/20" },
  { label: "Money", href: "/prototype/money", icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20" },
  { label: "Business", href: "/prototype/business", icon: Briefcase, color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20" },
  { label: "Analytics", href: "/prototype/analytics", icon: BarChart3, color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/20" },
];

export default function PrototypeLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isActive = (href: string | null) => {
    if (!href) return false;
    return pathname === href || (href !== "/prototype/dashboard" && pathname.startsWith(href));
  };
  const isMoreActive = moreSections.some((s) => pathname.startsWith(s.href));

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0B0F1A] text-white antialiased overflow-x-hidden">
        <Providers>
          <div className="min-h-screen bg-[#0B0F1A] grid-bg">

            {/* Mobile Header */}
            <header
              className="fixed top-0 left-0 right-0 z-40 bg-[#0B0F1A]/95 backdrop-blur-xl border-b border-white/5"
              style={{ paddingTop: "env(safe-area-inset-top)" }}
            >
              <div className="flex items-center justify-between px-4 h-14">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#F59E0B] flex items-center justify-center">
                    <Shield className="w-3.5 h-3.5 text-[#0B0F1A]" />
                  </div>
                  <span className="font-black text-white text-sm tracking-wide">OVERSEER</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/8 rounded-full px-3 py-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] text-slate-400">Score</span>
                  <span className="text-[11px] font-bold text-[#F59E0B]">78%</span>
                </div>
                <button onClick={() => setProfileOpen(true)} className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full px-2 py-0.5">
                    <Zap className="w-3 h-3 text-[#F59E0B]" />
                    <span className="text-[11px] font-bold text-[#F59E0B]">L7</span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center">
                    <span className="text-xs font-bold text-[#F59E0B]">A</span>
                  </div>
                </button>
              </div>
            </header>

            {/* Main content */}
            <main
              className="min-h-screen"
              style={{
                paddingTop: "calc(env(safe-area-inset-top) + 56px)",
                paddingBottom: "calc(env(safe-area-inset-bottom) + 80px)",
              }}
            >
              <div className="px-4 py-4">{children}</div>
            </main>

            {/* More drawer */}
            <AnimatePresence>
              {moreOpen && (
                <>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
                    onClick={() => setMoreOpen(false)} />
                  <motion.div
                    initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 30, stiffness: 300 }}
                    className="fixed bottom-0 left-0 right-0 z-50 bg-[#0F1628] rounded-t-3xl border-t border-white/10"
                    style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 90px)" }}
                  >
                    <div className="flex justify-center pt-3 pb-2">
                      <div className="w-10 h-1 bg-white/20 rounded-full" />
                    </div>
                    <div className="flex items-center justify-between px-6 py-3">
                      <span className="text-sm font-bold text-white uppercase tracking-wider">More</span>
                      <button onClick={() => setMoreOpen(false)} className="p-1.5 rounded-lg bg-white/5">
                        <X className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 px-4 pb-4">
                      {moreSections.map((s) => {
                        const Icon = s.icon;
                        const active = pathname.startsWith(s.href);
                        return (
                          <Link key={s.href} href={s.href} onClick={() => setMoreOpen(false)}
                            className={cn("flex items-center gap-3 p-4 rounded-2xl border transition-all active:scale-95",
                              active ? s.bg : "bg-white/3 border-white/8")}>
                            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center", s.bg)}>
                              <Icon className={cn("w-5 h-5", s.color)} />
                            </div>
                            <span className={cn("text-sm font-semibold", active ? s.color : "text-white")}>{s.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Profile drawer */}
            <AnimatePresence>
              {profileOpen && (
                <>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
                    onClick={() => setProfileOpen(false)} />
                  <motion.div
                    initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 30, stiffness: 300 }}
                    className="fixed bottom-0 left-0 right-0 z-50 bg-[#0F1628] rounded-t-3xl border-t border-white/10"
                    style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 90px)" }}
                  >
                    <div className="flex justify-center pt-3 pb-1">
                      <div className="w-10 h-1 bg-white/20 rounded-full" />
                    </div>
                    <div className="px-6 py-4 border-b border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center">
                          <span className="text-lg font-black text-[#F59E0B]">A</span>
                        </div>
                        <div>
                          <div className="font-bold text-white">Alex Operator</div>
                          <div className="text-xs text-slate-500">demo@overseer.ai</div>
                        </div>
                      </div>
                      <div className="mt-4 p-3 rounded-xl bg-white/3 border border-white/5">
                        <div className="flex justify-between text-xs mb-2">
                          <span className="text-slate-400">Level 7 · Builder</span>
                          <span className="text-[#F59E0B] font-bold">62%</span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full progress-bar-gold w-[62%]" />
                        </div>
                      </div>
                    </div>
                    <div className="px-4 py-3 space-y-1">
                      <Link href="/prototype/settings" onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 p-4 rounded-2xl bg-white/3 border border-white/5">
                        <Settings className="w-5 h-5 text-slate-400" />
                        <span className="text-sm font-medium text-white">Settings</span>
                      </Link>
                      <Link href="/prototype/billing" onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 p-4 rounded-2xl bg-white/3 border border-white/5">
                        <CreditCard className="w-5 h-5 text-slate-400" />
                        <span className="text-sm font-medium text-white">Billing & Plans</span>
                      </Link>
                      <Link href="/login"
                        className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/5 border border-red-500/10">
                        <LogOut className="w-5 h-5 text-red-400" />
                        <span className="text-sm font-medium text-red-400">Sign Out</span>
                      </Link>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Bottom Tab Bar */}
            <nav
              className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B0F1A]/95 backdrop-blur-xl border-t border-white/8"
              style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
            >
              <div className="flex items-end justify-around px-2 pt-2 pb-1">
                {primaryTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = tab.href ? isActive(tab.href) : false;

                  if (tab.isCenter) {
                    return (
                      <Link key={tab.href} href={tab.href!} className="flex flex-col items-center gap-1 -mt-5">
                        <motion.div whileTap={{ scale: 0.92 }}
                          className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg",
                            active ? "bg-[#F59E0B] shadow-[0_0_20px_rgba(245,158,11,0.5)]"
                                   : "bg-[#F59E0B]/90 shadow-[0_0_16px_rgba(245,158,11,0.3)]")}>
                          <Icon className="w-6 h-6 text-[#0B0F1A]" />
                        </motion.div>
                        <span className={cn("text-[10px] font-semibold", active ? "text-[#F59E0B]" : "text-slate-500")}>
                          {tab.label}
                        </span>
                      </Link>
                    );
                  }

                  if (!tab.href) {
                    return (
                      <button key="more" onClick={() => setMoreOpen(true)}
                        className="flex flex-col items-center gap-1 py-1 px-3">
                        <Icon className={cn("w-6 h-6", isMoreActive ? "text-[#F59E0B]" : "text-slate-500")} />
                        <span className={cn("text-[10px] font-medium", isMoreActive ? "text-[#F59E0B]" : "text-slate-500")}>More</span>
                      </button>
                    );
                  }

                  return (
                    <Link key={tab.href} href={tab.href}
                      className="flex flex-col items-center gap-1 py-1 px-3">
                      <motion.div whileTap={{ scale: 0.88 }} className="relative">
                        {active && <motion.div layoutId="proto-tab" className="absolute -inset-2 bg-[#F59E0B]/10 rounded-xl" />}
                        <Icon className={cn("w-6 h-6 relative z-10", active ? "text-[#F59E0B]" : "text-slate-500")} />
                      </motion.div>
                      <span className={cn("text-[10px] font-medium", active ? "text-[#F59E0B]" : "text-slate-500")}>
                        {tab.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </nav>
          </div>
        </Providers>
      </body>
    </html>
  );
}
