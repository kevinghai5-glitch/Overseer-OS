"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Send, AlertTriangle, BarChart3, Calendar, Zap, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

const DEMO_MESSAGES = [
  {
    id: "1", role: "OVERSEER",
    content: "I'm watching your inputs. You're here — that's the first step. What do you want to work on? Or would you prefer I just tell you what I'm seeing?",
  },
  {
    id: "2", role: "USER",
    content: "Give me a review of this week.",
  },
  {
    id: "3", role: "OVERSEER",
    content: "Week analysis:\n\nFitness: 6/7 days — your strongest category. No excuses there.\n\nBusiness output: 3 content pieces, 15 DMs, zero sales calls booked. That's weak. Content compounds; DMs without follow-up don't.\n\nDeep work: logged once this week. You're optimizing your system instead of executing inside it.\n\nThe gap between what you say matters and where your time actually goes is widening. That gap is where ambition dies.",
  },
];

const quickActions = [
  { label: "Review My Day", icon: Calendar, prompt: "Give me a brutally honest review of my execution today." },
  { label: "Analyze My Week", icon: BarChart3, prompt: "Analyze my week. Where did I fall short?" },
  { label: "Call Me Out", icon: AlertTriangle, prompt: "Call me out. What am I avoiding?" },
  { label: "Generate Today's Plan", icon: Zap, prompt: "Generate my priority plan for today." },
];

const OVERSEER_REPLIES: Record<string, string> = {
  default: "Your data tells a story. The question is whether you're willing to read it accurately.\n\nRight now: fitness is consistent, deep work is not. Every day you skip focused work, you're compounding a deficit that metrics won't forgive.",
  day: "Today's execution so far: 78%. Workout done — good. Habits at 57% — acceptable, not great. Deep work: zero. That's the problem. You're maintaining your identity (fitness) while neglecting your leverage (focused output). Fix it before midnight.",
  week: "Week 3 pattern: high physical consistency, low cognitive output. You're fit but not productive. Your best earning potential comes from focused work — and you're averaging one session per week. That's not a strategy, that's avoidance.",
  callout: "You keep adding habits to track instead of shipping work. You reorganized your Notion twice this week. You read about productivity instead of being productive. Classic high-performer trap: mistaking motion for progress. Stop refining the system. Execute in it.",
  plan: "Today's non-negotiables:\n1. 90-min deep work block — product only, no distractions (9–10:30am)\n2. 5 real outreach messages with personalization, not templates\n3. One content piece published before 3pm\n4. Workout already done — good\n\nSkip any of these and the day scores below 60. No exceptions.",
};

function getReply(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("day") || lower.includes("today")) return OVERSEER_REPLIES.day;
  if (lower.includes("week")) return OVERSEER_REPLIES.week;
  if (lower.includes("call") || lower.includes("out") || lower.includes("avoid")) return OVERSEER_REPLIES.callout;
  if (lower.includes("plan") || lower.includes("focus") || lower.includes("priority")) return OVERSEER_REPLIES.plan;
  return OVERSEER_REPLIES.default;
}

export default function PrototypeOverseerPage() {
  const [messages, setMessages] = useState(DEMO_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg = { id: Date.now().toString(), role: "USER", content: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const reply = { id: (Date.now() + 1).toString(), role: "OVERSEER", content: getReply(text) };
    setMessages(prev => [...prev, reply]);
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center">
            <Brain className="w-5 h-5 text-[#F59E0B]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">The Overseer</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
              <span className="text-xs text-[#F59E0B]/70">AI Active — Watching Your Inputs</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chat */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
          <div className="glass-card-gold flex flex-col" style={{ minHeight: "600px" }}>
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <span className="text-sm font-semibold text-white">Overseer Interface</span>
              <span className="text-[10px] font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full px-2.5 py-0.5">LIVE</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: "460px" }}>
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className={cn("flex gap-3", msg.role === "USER" ? "flex-row-reverse" : "flex-row")}>
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5",
                      msg.role === "OVERSEER" ? "bg-[#F59E0B]/20 border border-[#F59E0B]/30" : "bg-white/10 border border-white/10")}>
                      {msg.role === "OVERSEER" ? <Brain className="w-4 h-4 text-[#F59E0B]" /> : <Shield className="w-4 h-4 text-slate-400" />}
                    </div>
                    <div className={cn("max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed",
                      msg.role === "OVERSEER" ? "bg-[#F59E0B]/5 border border-[#F59E0B]/10 text-slate-200" : "bg-white/5 border border-white/10 text-slate-300")}>
                      {msg.role === "OVERSEER" && <div className="text-[10px] text-[#F59E0B] font-bold uppercase tracking-wider mb-1.5">Overseer</div>}
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center flex-shrink-0">
                      <Brain className="w-4 h-4 text-[#F59E0B]" />
                    </div>
                    <div className="bg-[#F59E0B]/5 border border-[#F59E0B]/10 rounded-xl px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {[0, 150, 300].map(d => (
                          <div key={d} className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-bounce" style={{ animationDelay: `${d}ms` }} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={endRef} />
            </div>

            <div className="p-4 border-t border-white/5">
              <div className="flex gap-2">
                <textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
                  placeholder="Ask the Overseer anything about your execution..."
                  className="flex-1 min-h-[80px] rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#F59E0B] resize-none"
                />
                <button
                  onClick={() => send(input)}
                  disabled={loading || !input.trim()}
                  className="self-end w-10 h-10 rounded-lg bg-[#F59E0B] text-[#0B0F1A] flex items-center justify-center hover:bg-[#D97706] disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Panel */}
        <div className="space-y-4">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-white mb-3">Quick Actions</h3>
              <div className="space-y-2">
                {quickActions.map(a => {
                  const Icon = a.icon;
                  return (
                    <button key={a.label} onClick={() => send(a.prompt)} disabled={loading}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors text-left">
                      <Icon className="w-3.5 h-3.5 text-[#F59E0B] flex-shrink-0" />
                      {a.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-white mb-3">Pattern Detection</h3>
              <div className="space-y-3">
                {[
                  { color: "text-orange-400", bg: "bg-orange-400/5 border-orange-400/10", title: "Weak Point", desc: "Deep work logged only 1x this week. High-leverage work displaced by low-value activity." },
                  { color: "text-[#F59E0B]", bg: "bg-[#F59E0B]/5 border-[#F59E0B]/10", title: "Strength", desc: "Fitness at 85% consistency. Use this physical discipline as a template for business output." },
                  { color: "text-blue-400", bg: "bg-blue-400/5 border-blue-400/10", title: "Insight", desc: "Best execution days correlate with morning fitness before 9am. Log workout early = better day." },
                ].map((c, i) => (
                  <div key={i} className={cn("p-3 rounded-xl border", c.bg)}>
                    <div className={cn("text-[10px] font-bold uppercase tracking-wider mb-1", c.color)}>{c.title}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
