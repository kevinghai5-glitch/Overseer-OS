import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

export function getLevel(totalXP: number): number {
  // Each level requires progressively more XP
  let level = 1;
  let xpRequired = 500;
  let remaining = totalXP;

  while (remaining >= xpRequired) {
    remaining -= xpRequired;
    level++;
    xpRequired = Math.floor(xpRequired * 1.3);
  }

  return level;
}

export function getLevelTitle(level: number): string {
  if (level >= 50) return "Machine";
  if (level >= 20) return "Elite Operator";
  if (level >= 10) return "Operator";
  if (level >= 5) return "Builder";
  return "Initiate";
}

export function getXPForLevel(level: number): { current: number; required: number; totalForLevel: number } {
  let xpRequired = 500;
  let total = 0;

  for (let i = 1; i < level; i++) {
    total += xpRequired;
    xpRequired = Math.floor(xpRequired * 1.3);
  }

  return { current: total, required: xpRequired, totalForLevel: total };
}

export function getXPProgress(totalXP: number): { level: number; title: string; currentXP: number; requiredXP: number; percentage: number } {
  const level = getLevel(totalXP);
  const { current, required } = getXPForLevel(level);
  const currentXP = totalXP - current;
  const percentage = Math.min(Math.round((currentXP / required) * 100), 100);

  return {
    level,
    title: getLevelTitle(level),
    currentXP,
    requiredXP: required,
    percentage,
  };
}

export function getScoreColor(score: number): string {
  if (score >= 80) return "text-emerald-400";
  if (score >= 60) return "text-gold-DEFAULT";
  if (score >= 40) return "text-orange-400";
  return "text-red-400";
}

export function getScoreLabel(score: number): string {
  if (score >= 90) return "Exceptional";
  if (score >= 80) return "Strong";
  if (score >= 70) return "Solid";
  if (score >= 60) return "Decent";
  if (score >= 50) return "Below Target";
  if (score >= 40) return "Weak";
  return "Critical";
}

export function dateToString(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function today(): string {
  return dateToString(new Date());
}
