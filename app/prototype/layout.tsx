"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Brain, Target, CheckSquare, Dumbbell,
  DollarSign, Briefcase, BarChart3, Settings, CreditCard,
  Zap, Shield, Bell, ChevronDown, LogOut, User
} from "lucide-react";
import { cn } from "@/lib/utils";
import "../globals.css";
import { Providers } from "@/components/providers";

const navItems = [
  { label: "Dashboard", href: "/prototype/dashboard", icon: LayoutDashboard },
  { label: "Overseer", href: "/prototype/overseer", icon: Brain, badge: "AI" },
  { label: "Missions", href: "/prototype/missions", icon: Target },
  { label: "Habits", href: "/prototype/habits", icon: CheckSquare },
  { label: "Fitness", href: "/prototype/fitness", icon: Dumbbell },
  { label: "Money", href: "/prototype/money", icon: DollarSign },
  { label: "Business", href: "/prototype/business", icon: Briefcase },
  { label: "Analytics", href: "/prototype/analytics", icon: BarChart3 },
  { label: "Settings", href: "/prototype/settings", icon: Settings },
  { label: "Billing", href: "/prototype/billing", icon: CreditCard },
];

export default function PrototypeLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0B0F1A] text-white antialiased">
        <Providers>
          <div className="min-h-screen bg-[#0B0F1A] grid-bg">
            {/* Sidebar */}
            <aside className="fixed left-0 top-0 h-screen w-[220px] bg-[#0B0F1A]/95 border-r border-white/5 flex flex-col z-40 backdrop-blur-xl">
              {/* Logo */}
              <div className="p-5 border-b border-white/5">
                <Link href="/prototype/dashboard" className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center shadow-lg glow-gold-sm">
                    <Shield className="w-4 h-4 text-[#0B0F1A]" />
                  </div>
                  <div>
                    <span className="font-bold text-white text-sm tracking-wide">OVERSEER</span>
                    <div className="text-[10px] text-slate-500 tracking-widest uppercase">OS</div>
                  </div>
                </Link>
              </div>

              {/* Nav */}
              <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
                <p className="text-[10px] text-slate-600 uppercase tracking-widest px-3 mb-2 mt-1 font-semibold">Command Center</p>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link key={item.href} href={item.href}>
                      <motion.div
                        className={cn("sidebar-item relative", isActive && "active")}
                        whileHover={{ x: 2 }}
                        transition={{ duration: 0.1 }}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <span className="text-[9px] font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded px-1 py-0.5">
                            {item.badge}
                          </span>
                        )}
                      </motion.div>
                    </Link>
                  );
                })}
              </nav>

              {/* Plan Badge */}
              <div className="p-4 border-t border-white/5">
                <div className="rounded-xl p-3 text-center bg-[#F59E0B]/10 border border-[#F59E0B]/20">
                  <div className="flex items-center justify-center gap-1.5 mb-0.5">
                    <Zap className="w-3 h-3 text-[#F59E0B]" />
                    <span className="text-xs font-bold text-[#F59E0B]">PRO PLAN</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* TopBar */}
            <header className="fixed top-0 left-[220px] right-0 h-14 bg-[#0B0F1A]/90 backdrop-blur-xl border-b border-white/5 z-30 flex items-center justify-between px-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-slate-500">Today's Execution</span>
                  <span className="text-sm font-bold text-[#F59E0B]">78%</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-2 bg-white/3 border border-white/5 rounded-lg px-3 py-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span className="text-xs font-bold text-[#F59E0B]">7</span>
                  <span className="text-xs text-slate-500">Builder</span>
                  <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full progress-bar-gold w-[62%]" />
                  </div>
                  <span className="text-[10px] text-slate-600">62%</span>
                </div>
                <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <Bell className="w-4 h-4 text-slate-400" />
                </button>
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center">
                      <span className="text-xs font-bold text-[#F59E0B]">A</span>
                    </div>
                    <div className="hidden md:block text-left">
                      <div className="text-xs font-medium text-white leading-none">Alex Operator</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">demo@overseer.ai</div>
                    </div>
                    <ChevronDown className="w-3 h-3 text-slate-500" />
                  </button>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="absolute right-0 top-full mt-2 w-44 bg-[#0F1628] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
                    >
                      <div className="p-3 border-b border-white/5">
                        <div className="text-xs font-medium text-white">Alex Operator</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">demo@overseer.ai</div>
                      </div>
                      <div className="p-1">
                        <Link href="/prototype/settings" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-slate-300 hover:text-white transition-colors">
                          <Settings className="w-3.5 h-3.5" /> Settings
                        </Link>
                        <Link href="/prototype/billing" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-slate-300 hover:text-white transition-colors">
                          <User className="w-3.5 h-3.5" /> Billing
                        </Link>
                        <Link href="/login" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-500/10 text-sm text-slate-300 hover:text-red-400 transition-colors">
                          <LogOut className="w-3.5 h-3.5" /> Sign Out
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </header>

            {/* Main */}
            <main className="ml-[220px] pt-14 min-h-screen">
              <div className="p-6">{children}</div>
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
