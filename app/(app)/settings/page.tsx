"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings, User, Bell, Brain, Clock, Globe, Loader2, Save, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";

const aiTones = [
  { value: "BALANCED", label: "Balanced", description: "Honest feedback with balanced encouragement." },
  { value: "STRICT", label: "Strict", description: "Direct and demanding. No soft corners." },
  { value: "RUTHLESS", label: "Ruthless", description: "Brutal honesty. Holds nothing back." },
];

export default function SettingsPage() {
  const { data: session } = useSession();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: "",
    timezone: "America/New_York",
    dailyResetTime: "00:00",
    aiTone: "BALANCED",
  });

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) {
          setForm({
            name: d.user.name || "",
            timezone: d.user.timezone || "America/New_York",
            dailyResetTime: d.user.dailyResetTime || "00:00",
            aiTone: d.user.aiTone || "BALANCED",
          });
        }
      });
  }, []);

  const handleSave = async () => {
    await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const timezones = [
    "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles",
    "America/Anchorage", "Pacific/Honolulu", "Europe/London", "Europe/Paris",
    "Asia/Tokyo", "Asia/Shanghai", "Australia/Sydney",
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Settings className="w-6 h-6 text-gold-DEFAULT" />
          Settings
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">Configure your Overseer OS experience</p>
      </motion.div>

      {/* Profile */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <User className="w-4 h-4 text-gold-DEFAULT" />
              Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Display Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  value={session?.user?.email || ""}
                  disabled
                  className="mt-1.5 opacity-50"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Time & Region */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Globe className="w-4 h-4 text-gold-DEFAULT" />
              Time & Region
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Timezone</Label>
                <Select value={form.timezone} onValueChange={(v) => setForm({ ...form, timezone: v })}>
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {timezones.map((tz) => (
                      <SelectItem key={tz} value={tz}>{tz.replace(/_/g, " ")}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Daily Reset Time</Label>
                <Input
                  type="time"
                  value={form.dailyResetTime}
                  onChange={(e) => setForm({ ...form, dailyResetTime: e.target.value })}
                  className="mt-1.5"
                />
                <p className="text-[10px] text-slate-500 mt-1">When habits and daily missions reset</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* AI Tone */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Brain className="w-4 h-4 text-gold-DEFAULT" />
              AI Overseer Tone
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {aiTones.map((tone) => (
                <button
                  key={tone.value}
                  onClick={() => setForm({ ...form, aiTone: tone.value })}
                  className={cn(
                    "flex items-start gap-3 p-4 rounded-xl border text-left transition-all",
                    form.aiTone === tone.value
                      ? "border-gold-DEFAULT/30 bg-gold-DEFAULT/5"
                      : "border-white/5 bg-white/2 hover:border-white/10"
                  )}
                >
                  <div className={cn(
                    "w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 flex-shrink-0",
                    form.aiTone === tone.value ? "border-gold-DEFAULT bg-gold-DEFAULT" : "border-white/20"
                  )}>
                    {form.aiTone === tone.value && <Check className="w-3 h-3 text-navy-900" />}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">{tone.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{tone.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Bell className="w-4 h-4 text-gold-DEFAULT" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Daily reset reminder", desc: "Get reminded when the day resets", key: "dailyReset" },
              { label: "Habit check-in", desc: "Reminder to log habits before end of day", key: "habitReminder" },
              { label: "Overseer insights", desc: "Weekly performance review notifications", key: "weeklyReview" },
              { label: "Priority breach alerts", desc: "Alert when critical missions are overdue", key: "priorityAlert" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-4 peer-checked:bg-gold-DEFAULT after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                </label>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      <Button onClick={handleSave} className="w-full" size="lg">
        {saved ? (
          <><Check className="w-4 h-4" /> Settings Saved</>
        ) : (
          <><Save className="w-4 h-4" /> Save Settings</>
        )}
      </Button>
    </div>
  );
}
