"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain, Send, Loader2, RefreshCw, BarChart3, Calendar,
  Zap, AlertTriangle, MessageSquare, Shield
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "USER" | "OVERSEER";
  content: string;
  createdAt: string;
}

const quickActions = [
  { label: "Review My Day", icon: Calendar, type: "review", prompt: "Give me a brutally honest review of my execution today." },
  { label: "Analyze My Week", icon: BarChart3, type: "review", prompt: "Analyze my week. Where did I fall short? What patterns do you see?" },
  { label: "Call Me Out", icon: AlertTriangle, type: "callout", prompt: "Call me out. What am I avoiding or rationalizing?" },
  { label: "Generate Today's Plan", icon: Zap, type: "plan", prompt: "Generate my priority plan for today. Tell me exactly what to focus on." },
];

const patternCards = [
  {
    icon: AlertTriangle,
    color: "text-orange-400",
    bg: "bg-orange-400/5 border-orange-400/10",
    title: "Pattern Detected",
    description: "Deep work sessions logged only 1-2x per week. High-leverage work is being displaced by low-value tasks.",
  },
  {
    icon: Zap,
    color: "text-gold-DEFAULT",
    bg: "bg-gold-DEFAULT/5 border-gold-DEFAULT/10",
    title: "Strength Signal",
    description: "Fitness completion rate at 85%. You are most consistent with physical discipline. Use this momentum.",
  },
  {
    icon: Brain,
    color: "text-blue-400",
    bg: "bg-blue-400/5 border-blue-400/10",
    title: "Insight",
    description: "Your best execution days correlate with early morning fitness. Log workout before 9am = better day.",
  },
];

export default function OverseerPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "OVERSEER",
      content: "I'm watching your inputs. You're here — that's the first step. What do you want to work on? Or would you prefer I just tell you what I'm seeing?",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (content: string, type: string = "chat") => {
    if (!content.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "USER",
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/overseer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content, type }),
      });

      const data = await res.json();

      const overseerMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "OVERSEER",
        content: data.response || "No response received.",
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, overseerMsg]);
    } catch (error) {
      const errMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "OVERSEER",
        content: "Connection failed. Check your configuration.",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-gold-DEFAULT/20 border border-gold-DEFAULT/30 flex items-center justify-center">
            <Brain className="w-5 h-5 text-gold-DEFAULT" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">The Overseer</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="status-indicator bg-gold-DEFAULT" />
              <span className="text-xs text-gold-DEFAULT/70">AI Active — Watching Your Inputs</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chat Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 flex flex-col"
        >
          <Card className="glass-card-gold flex flex-col" style={{ minHeight: "600px" }}>
            <CardHeader className="pb-3 border-b border-white/5">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-gold-DEFAULT" />
                  Overseer Interface
                </CardTitle>
                <Badge variant="default" className="text-[10px]">LIVE</Badge>
              </div>
            </CardHeader>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: "460px" }}>
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn("flex gap-3", msg.role === "USER" ? "flex-row-reverse" : "flex-row")}
                  >
                    {/* Avatar */}
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5",
                      msg.role === "OVERSEER"
                        ? "bg-gold-DEFAULT/20 border border-gold-DEFAULT/30"
                        : "bg-white/10 border border-white/10"
                    )}>
                      {msg.role === "OVERSEER"
                        ? <Brain className="w-4 h-4 text-gold-DEFAULT" />
                        : <Shield className="w-4 h-4 text-slate-400" />
                      }
                    </div>

                    {/* Message bubble */}
                    <div className={cn(
                      "max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed",
                      msg.role === "OVERSEER"
                        ? "bg-gold-DEFAULT/5 border border-gold-DEFAULT/10 text-slate-200"
                        : "bg-white/5 border border-white/10 text-slate-300"
                    )}>
                      {msg.role === "OVERSEER" && (
                        <div className="text-[10px] text-gold-DEFAULT font-bold uppercase tracking-wider mb-1.5">
                          Overseer
                        </div>
                      )}
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </motion.div>
                ))}

                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gold-DEFAULT/20 border border-gold-DEFAULT/30 flex items-center justify-center flex-shrink-0">
                      <Brain className="w-4 h-4 text-gold-DEFAULT" />
                    </div>
                    <div className="bg-gold-DEFAULT/5 border border-gold-DEFAULT/10 rounded-xl px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold-DEFAULT animate-bounce" style={{ animationDelay: "0ms" }} />
                        <div className="w-1.5 h-1.5 rounded-full bg-gold-DEFAULT animate-bounce" style={{ animationDelay: "150ms" }} />
                        <div className="w-1.5 h-1.5 rounded-full bg-gold-DEFAULT animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5">
              <div className="flex gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask the Overseer anything about your execution..."
                  className="min-h-[80px] resize-none text-sm flex-1"
                />
                <Button
                  onClick={() => sendMessage(input)}
                  disabled={loading || !input.trim()}
                  className="self-end"
                  size="icon"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </Button>
              </div>
              <p className="text-[10px] text-slate-600 mt-2">Press Enter to send, Shift+Enter for new line</p>
            </div>
          </Card>
        </motion.div>

        {/* Right Panel */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={action.label}
                      variant="glass"
                      size="sm"
                      className="w-full justify-start gap-2.5 h-9"
                      onClick={() => sendMessage(action.prompt, action.type)}
                      disabled={loading}
                    >
                      <Icon className="w-3.5 h-3.5 text-gold-DEFAULT flex-shrink-0" />
                      <span className="text-xs">{action.label}</span>
                    </Button>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>

          {/* Pattern Detection */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Pattern Detection</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {patternCards.map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className={cn("p-3 rounded-xl border", card.bg)}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <Icon className={cn("w-3.5 h-3.5 flex-shrink-0", card.color)} />
                        <span className={cn("text-[10px] font-bold uppercase tracking-wider", card.color)}>{card.title}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{card.description}</p>
                    </motion.div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
