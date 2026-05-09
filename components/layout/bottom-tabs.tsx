"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Brain, Target, CheckSquare,
  MoreHorizontal, Dumbbell, DollarSign, Briefcase,
  BarChart3, X
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const primaryTabs = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "Missions", href: "/missions", icon: Target },
  { label: "Overseer", href: "/overseer", icon: Brain, isCenter: true },
  { label: "Habits", href: "/habits", icon: CheckSquare },
  { label: "More", href: null, icon: MoreHorizontal },
];

const moreSections = [
  { label: "Fitness", href: "/fitness", icon: Dumbbell, color: "text-orange-400", bg: "bg-orange-400/10 border-orange-400/20" },
  { label: "Money", href: "/money", icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20" },
  { label: "Business", href: "/business", icon: Briefcase, color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20" },
  { label: "Analytics", href: "/analytics", icon: BarChart3, color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/20" },
];

interface BottomTabsProps {
  basePath?: string;
}

export function BottomTabs({ basePath = "" }: BottomTabsProps) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string | null) => {
    if (!href) return false;
    const fullHref = basePath + href;
    if (href === "/dashboard") return pathname === fullHref || pathname === basePath + "/";
    return pathname.startsWith(fullHref);
  };

  const isMoreActive = moreSections.some((s) => pathname.startsWith(basePath + s.href));

  return (
    <>
      {/* More drawer overlay */}
      <AnimatePresence>
        {moreOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
              onClick={() => setMoreOpen(false)}
            />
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
                {moreSections.map((section) => {
                  const Icon = section.icon;
                  const active = pathname.startsWith(basePath + section.href);
                  return (
                    <Link
                      key={section.href}
                      href={basePath + section.href}
                      onClick={() => setMoreOpen(false)}
                      className={cn(
                        "flex items-center gap-3 p-4 rounded-2xl border transition-all active:scale-95",
                        active ? section.bg + " border-opacity-50" : "bg-white/3 border-white/8"
                      )}
                    >
                      <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center", section.bg)}>
                        <Icon className={cn("w-5 h-5", section.color)} />
                      </div>
                      <span className={cn("text-sm font-semibold", active ? section.color : "text-white")}>
                        {section.label}
                      </span>
                    </Link>
                  );
                })}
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
            const active = tab.href ? isActive(tab.href) : isMoreActive;
            const isMoreTab = !tab.href;

            if (tab.isCenter) {
              return (
                <Link
                  key={tab.href}
                  href={basePath + tab.href!}
                  className="flex flex-col items-center gap-1 -mt-5 touch-target"
                >
                  <motion.div
                    whileTap={{ scale: 0.92 }}
                    className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all",
                      active
                        ? "bg-[#F59E0B] shadow-[0_0_20px_rgba(245,158,11,0.5)]"
                        : "bg-[#F59E0B]/90 shadow-[0_0_16px_rgba(245,158,11,0.3)]"
                    )}
                  >
                    <Icon className="w-6 h-6 text-[#0B0F1A]" />
                  </motion.div>
                  <span className={cn(
                    "text-[10px] font-semibold",
                    active ? "text-[#F59E0B]" : "text-slate-500"
                  )}>
                    {tab.label}
                  </span>
                </Link>
              );
            }

            if (isMoreTab) {
              return (
                <button
                  key="more"
                  onClick={() => setMoreOpen(true)}
                  className="flex flex-col items-center gap-1 py-1 px-3 touch-target"
                >
                  <motion.div whileTap={{ scale: 0.88 }} className="relative">
                    <Icon className={cn("w-6 h-6", (active || isMoreActive) ? "text-[#F59E0B]" : "text-slate-500")} />
                  </motion.div>
                  <span className={cn("text-[10px] font-medium", (active || isMoreActive) ? "text-[#F59E0B]" : "text-slate-500")}>
                    More
                  </span>
                </button>
              );
            }

            return (
              <Link
                key={tab.href}
                href={basePath + tab.href!}
                className="flex flex-col items-center gap-1 py-1 px-3 touch-target"
              >
                <motion.div whileTap={{ scale: 0.88 }} className="relative">
                  {active && (
                    <motion.div
                      layoutId={`tab-indicator-${basePath}`}
                      className="absolute -inset-2 bg-[#F59E0B]/10 rounded-xl"
                    />
                  )}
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
    </>
  );
}
