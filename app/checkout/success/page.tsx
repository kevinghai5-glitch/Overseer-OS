import Link from "next/link";
import { CheckCircle2, ArrowRight, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-[#0B0F1A] grid-bg flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
        </div>
        <h1 className="text-3xl font-black text-white mb-3">Upgrade Complete</h1>
        <p className="text-slate-400 mb-8">
          Your account has been upgraded. Your AI Overseer is now fully operational. Time to execute.
        </p>
        <Link href="/dashboard">
          <Button size="lg" className="gap-2">
            Access Command Center <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
