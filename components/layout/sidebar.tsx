"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Brain, Target, CheckSquare, Dumbbell,
  DollarSign, Briefcase, BarChart3, Settings, CreditCard,
  Zap, Shield
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Overseer", href: "/overseer", icon: Brain, badge: "AI" },
  { label: "Missions", href: "/missions", icon: Target },
  { label: "Habits", href: "/habits", icon: CheckSquare },
  { label: "Fitness", href: "/fitness", icon: Dumbbell },
  { label: "Money", href: "/money", icon: DollarSign },
  { label: "Business", href: "/business", icon: Briefcase },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
];

const bottomItems = [
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Billing", href: "/billing", icon: CreditCard },
];

interface SidebarProps {
  plan?: string;
}

export function Sidebar({ plan = "FREE" }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[220px] bg-navy-900/95 border-r border-white/5 flex flex-col z-40 backdrop-blur-xl">
      {/* Logo */}
      <div className="p-5 border-b border-white/5">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center shadow-lg glow-gold-sm">
            <Shield className="w-4 h-4 text-navy-900" />
          </div>
          <div>
            <span className="font-bold text-white text-sm tracking-wide">OVERSEER</span>
            <div className="text-[10px] text-slate-500 tracking-widest uppercase">OS</div>
          </div>
        </Link>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        <div className="mb-3">
          <p className="text-[10px] text-slate-600 uppercase tracking-widest px-3 mb-2 font-semibold">Command Center</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  className={cn("sidebar-item", isActive && "active")}
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.1 }}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-bold text-gold-DEFAULT bg-gold-DEFAULT/10 border border-gold-DEFAULT/20 rounded px-1 py-0.5">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-gold-DEFAULT rounded-r"
                      layoutId="activeIndicator"
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>

        <div className="pt-2">
          <p className="text-[10px] text-slate-600 uppercase tracking-widest px-3 mb-2 font-semibold">Account</p>
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  className={cn("sidebar-item", isActive && "active")}
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.1 }}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Plan Badge */}
      <div className="p-4 border-t border-white/5">
        <div className={cn(
          "rounded-xl p-3 text-center",
          plan === "ELITE" ? "bg-gold-DEFAULT/10 border border-gold-DEFAULT/20" :
          plan === "PRO" ? "bg-blue-500/10 border border-blue-500/20" :
          "bg-white/3 border border-white/5"
        )}>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <Zap className={cn("w-3 h-3", plan === "ELITE" ? "text-gold-DEFAULT" : plan === "PRO" ? "text-blue-400" : "text-slate-500")} />
            <span className={cn("text-xs font-bold", plan === "ELITE" ? "text-gold-DEFAULT" : plan === "PRO" ? "text-blue-400" : "text-slate-500")}>
              {plan} PLAN
            </span>
          </div>
          {plan === "FREE" && (
            <Link href="/billing">
              <span className="text-[10px] text-slate-500 hover:text-gold-DEFAULT transition-colors cursor-pointer">
                Upgrade to Pro →
              </span>
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
