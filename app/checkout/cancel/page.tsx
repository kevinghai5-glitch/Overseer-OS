import Link from "next/link";
import { XCircle, ArrowLeft, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen bg-[#0B0F1A] grid-bg flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-slate-500/10 border border-slate-500/20 flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-slate-400" />
        </div>
        <h1 className="text-3xl font-black text-white mb-3">Payment Cancelled</h1>
        <p className="text-slate-400 mb-8">
          No charges were made. You can upgrade whenever you're ready to level up your execution.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/dashboard">
            <Button variant="outline" size="lg">
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </Button>
          </Link>
          <Link href="/billing">
            <Button size="lg">View Plans</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
