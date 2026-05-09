"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CreditCard, Check, Zap, Shield, Crown, Loader2, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PLANS } from "@/lib/stripe";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";

const planIcons = { FREE: Shield, PRO: Zap, ELITE: Crown };
const planColors = {
  FREE: "border-white/10 bg-white/2",
  PRO: "border-blue-500/30 bg-blue-500/5",
  ELITE: "border-gold-DEFAULT/30 bg-gold-DEFAULT/5",
};

export default function BillingPage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState<string | null>(null);
  const [portalLoading, setPortalLoading] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<"FREE" | "PRO" | "ELITE">("FREE");
  const [periodEnd, setPeriodEnd] = useState<string | null>(null);
  const [hasSubscription, setHasSubscription] = useState(false);

  useEffect(() => {
    fetch("/api/subscription")
      .then((r) => r.json())
      .then((d) => {
        setCurrentPlan(d.plan || "FREE");
        setPeriodEnd(d.periodEnd || null);
        setHasSubscription(d.hasSubscription || false);
      });
  }, []);

  const handleUpgrade = async (plan: "PRO" | "ELITE") => {
    setLoading(plan);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setLoading(null);
    }
  };

  const handlePortal = async () => {
    setPortalLoading(true);
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch (error) {
      console.error("Portal error:", error);
    } finally {
      setPortalLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <CreditCard className="w-6 h-6 text-gold-DEFAULT" />
          Billing
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">Manage your subscription and plan</p>
      </motion.div>

      {/* Current Plan Status */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="p-6 border-gold-DEFAULT/10 bg-gold-DEFAULT/3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold-DEFAULT/20 border border-gold-DEFAULT/30 flex items-center justify-center">
                <Zap className="w-6 h-6 text-gold-DEFAULT" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white text-lg">{PLANS[currentPlan].name}</h3>
                  <Badge variant={currentPlan === "FREE" ? "free" : currentPlan === "PRO" ? "default" : "success"}>Current</Badge>
                </div>
                <p className="text-sm text-slate-400 mt-0.5">
                  {currentPlan === "FREE" ? "Basic access · Limited features" : `Active subscription${periodEnd ? ` · Renews ${new Date(periodEnd).toLocaleDateString()}` : ""}`}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={handlePortal} disabled={portalLoading}>
              {portalLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><ExternalLink className="w-3.5 h-3.5" /> Manage</>}
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Pricing Plans */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Choose Your Plan</h2>
        <div className="grid lg:grid-cols-3 gap-6">
          {(["FREE", "PRO", "ELITE"] as const).map((planKey, i) => {
            const plan = PLANS[planKey];
            const Icon = planIcons[planKey];
            const isElite = planKey === "ELITE";
            const isPro = planKey === "PRO";
            const isFree = planKey === "FREE";

            return (
              <motion.div
                key={planKey}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={cn(isElite && "relative")}
              >
                {isElite && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <div className="bg-gold-DEFAULT text-navy-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Most Powerful
                    </div>
                  </div>
                )}

                <Card className={cn(
                  "p-6 transition-all flex flex-col h-full",
                  planColors[planKey],
                  isElite && "border-gold-DEFAULT/40 glow-gold-sm"
                )}>
                  {/* Plan Header */}
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        isElite ? "bg-gold-DEFAULT/20 border border-gold-DEFAULT/30" :
                        isPro ? "bg-blue-500/20 border border-blue-500/30" :
                        "bg-white/5 border border-white/10"
                      )}>
                        <Icon className={cn("w-5 h-5", isElite ? "text-gold-DEFAULT" : isPro ? "text-blue-400" : "text-slate-400")} />
                      </div>
                      <div>
                        <h3 className="font-bold text-white">{plan.name}</h3>
                        <div className="flex items-baseline gap-0.5">
                          <span className="text-2xl font-black text-white">${plan.price}</span>
                          {plan.price > 0 && <span className="text-sm text-slate-400">/mo</span>}
                          {plan.price === 0 && <span className="text-sm text-slate-400">forever</span>}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex-1 space-y-2.5 mb-6">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2.5">
                        <div className={cn(
                          "w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0",
                          isElite ? "bg-gold-DEFAULT/20" : isPro ? "bg-blue-500/20" : "bg-white/5"
                        )}>
                          <Check className={cn("w-2.5 h-2.5", isElite ? "text-gold-DEFAULT" : isPro ? "text-blue-400" : "text-slate-400")} />
                        </div>
                        <span className="text-sm text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  {currentPlan === planKey ? (
                    <Button variant="outline" className="w-full" disabled>Current Plan</Button>
                  ) : isFree ? (
                    <Button variant="outline" className="w-full" disabled>Downgrade</Button>
                  ) : (
                    <Button
                      className={cn("w-full", !isElite && "bg-blue-600 hover:bg-blue-700 text-white")}
                      variant={isElite ? "default" : "secondary"}
                      onClick={() => handleUpgrade(planKey as "PRO" | "ELITE")}
                      disabled={!!loading}
                    >
                      {loading === planKey ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        `Upgrade to ${plan.name}`
                      )}
                    </Button>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* FAQ */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Billing FAQ</h3>
          <div className="space-y-4 text-sm">
            {[
              { q: "Can I cancel anytime?", a: "Yes. Cancel anytime. You keep access until the end of your billing period." },
              { q: "What happens to my data if I downgrade?", a: "Your data is preserved. You'll just lose access to premium features until you re-upgrade." },
              { q: "Is there a free trial?", a: "The Free plan is permanent. Pro and Elite plans can be tested and cancelled before renewal." },
              { q: "How does billing work?", a: "Monthly subscriptions. Cancel before renewal to avoid the next charge. All billing is handled securely via Stripe." },
            ].map((item) => (
              <div key={item.q}>
                <p className="text-white font-medium">{item.q}</p>
                <p className="text-slate-400 mt-1">{item.a}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
