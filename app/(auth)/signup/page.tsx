"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Eye, EyeOff, Loader2, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const features = [
  "AI Overseer that holds you accountable",
  "Mission tracking with XP rewards",
  "Gamified habit system with streaks",
  "Fitness & money command center",
];

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Failed to create account.");
      setLoading(false);
    } else {
      const { signIn } = await import("next-auth/react");
      await signIn("credentials", { email, password, redirect: false });
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] grid-bg flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-DEFAULT/5 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 items-center relative">
        {/* Left: Value prop */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="hidden md:block"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center glow-gold-sm">
              <Shield className="w-5 h-5 text-navy-900" />
            </div>
            <span className="font-bold text-white text-lg tracking-wide">OVERSEER OS</span>
          </div>

          <h2 className="text-3xl font-bold text-white mb-3 leading-tight">
            Build your life like you mean it.
          </h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            An AI command center for people who take their execution seriously. Track everything. Score yourself daily. Get called out when you slip.
          </p>

          <div className="space-y-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-gold-DEFAULT/20 border border-gold-DEFAULT/30 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-gold-DEFAULT" />
                </div>
                <span className="text-sm text-slate-300">{feature}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-xl bg-gold-DEFAULT/5 border border-gold-DEFAULT/10">
            <p className="text-sm italic text-slate-400">
              "Your inputs are behind your ambition. This system fixes that."
            </p>
            <p className="text-xs text-gold-DEFAULT mt-2">— The Overseer</p>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="text-center mb-6 md:hidden">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl gold-gradient glow-gold mb-3">
              <Shield className="w-6 h-6 text-navy-900" />
            </div>
            <h1 className="text-xl font-bold text-white">Create Your Account</h1>
          </div>

          <div className="glass-card p-8">
            <div className="mb-6 hidden md:block">
              <h3 className="text-lg font-semibold text-white">Initialize your OS</h3>
              <p className="text-sm text-slate-400 mt-1">Free account. No credit card required.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPass ? "text" : "password"}
                    placeholder="Min. 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400"
                >
                  {error}
                </motion.div>
              )}

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Launch Overseer OS
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>

              <p className="text-[11px] text-slate-600 text-center">
                By creating an account, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>

            <div className="mt-5 pt-4 border-t border-white/5 text-center">
              <p className="text-sm text-slate-500">
                Already have an account?{" "}
                <Link href="/login" className="text-gold-DEFAULT hover:text-gold-light transition-colors font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
