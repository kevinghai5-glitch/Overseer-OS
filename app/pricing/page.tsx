"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Check, Zap, Crown, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PLANS } from "@/lib/stripe";

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = async (plan: "PRO" | "ELITE") => {
    setLoading(plan);
    window.location.href = "/signup";
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] grid-bg text-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
            <Shield className="w-4 h-4 text-navy-900" />
          </div>
          <span className="font-bold text-white">OVERSEER OS</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login"><Button variant="ghost" size="sm">Sign In</Button></Link>
          <Link href="/signup"><Button size="sm">Get Started</Button></Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-gold-DEFAULT/10 border border-gold-DEFAULT/20 rounded-full px-4 py-1.5 text-sm text-gold-DEFAULT font-medium mb-6">
            <Zap className="w-3.5 h-3.5" />
            Simple Pricing
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Build your elite OS.
            <br />
            <span className="gold-text">Pick your level.</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            No fluff. No per-feature nickeling. Just the tools to build the life you keep saying you want.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid lg:grid-cols-3 gap-8 mt-14">
          {(["FREE", "PRO", "ELITE"] as const).map((planKey, i) => {
            const plan = PLANS[planKey];
            const isElite = planKey === "ELITE";
            const isPro = planKey === "PRO";

            return (
              <motion.div
                key={planKey}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={cn("relative", isElite && "lg:-mt-4")}
              >
                {isElite && (
                  <div className="absolute -top-4 inset-x-0 flex justify-center">
                    <div className="bg-gold-DEFAULT text-navy-900 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                      Most Powerful
                    </div>
                  </div>
                )}

                <div className={cn(
                  "rounded-2xl border p-8 text-left h-full flex flex-col",
                  isElite ? "border-gold-DEFAULT/40 bg-gold-DEFAULT/5 glow-gold-sm" :
                  isPro ? "border-blue-500/20 bg-blue-500/3" :
                  "border-white/5 bg-white/2"
                )}>
                  <div className="mb-8">
                    <h3 className="font-bold text-white text-xl mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-white">${plan.price}</span>
                      {plan.price > 0 && <span className="text-slate-400">/month</span>}
                      {plan.price === 0 && <span className="text-slate-400">free forever</span>}
                    </div>
                  </div>

                  <div className="flex-1 space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className={cn(
                          "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0",
                          isElite ? "bg-gold-DEFAULT/20" : isPro ? "bg-blue-500/20" : "bg-white/5"
                        )}>
                          <Check className={cn("w-3 h-3", isElite ? "text-gold-DEFAULT" : isPro ? "text-blue-400" : "text-slate-500")} />
                        </div>
                        <span className="text-slate-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {planKey === "FREE" ? (
                    <Link href="/signup">
                      <Button variant="outline" className="w-full">
                        Start Free <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/signup">
                      <Button
                        className={cn("w-full", isPro && "bg-blue-600 hover:bg-blue-700 text-white")}
                        variant={isElite ? "default" : "secondary"}
                      >
                        Get {plan.name} <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="text-slate-600 text-sm mt-8">
          All plans include a 14-day money-back guarantee. Cancel anytime.
        </p>
      </div>
    </div>
  );
}
