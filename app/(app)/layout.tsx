import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { MobileHeader } from "@/components/layout/mobile-header";
import { BottomTabs } from "@/components/layout/bottom-tabs";
import { getTotalXP } from "@/lib/gamification";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const [totalXP, todayScore] = await Promise.all([
    getTotalXP(session.user.id),
    prisma.dailyScore.findFirst({
      where: {
        userId: session.user.id,
        date: new Date(new Date().toISOString().split("T")[0]),
      },
    }),
  ]);

  return (
    <div className="min-h-screen bg-[#0B0F1A] grid-bg">
      <MobileHeader
        user={session.user}
        totalXP={totalXP}
        dailyScore={todayScore?.score || 0}
      />
      <main
        className="min-h-screen"
        style={{
          paddingTop: "calc(env(safe-area-inset-top) + 56px)",
          paddingBottom: "calc(env(safe-area-inset-bottom) + 80px)",
        }}
      >
        <div className="px-4 py-4">{children}</div>
      </main>
      <BottomTabs />
    </div>
  );
}
