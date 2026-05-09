import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/topbar";
import { getTotalXP } from "@/lib/gamification";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const [subscription, totalXP, todayScore] = await Promise.all([
    prisma.subscription.findUnique({ where: { userId: session.user.id } }),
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
      <Sidebar plan={subscription?.plan || "FREE"} />
      <TopBar
        user={session.user}
        totalXP={totalXP}
        dailyScore={todayScore?.score || 0}
      />
      <main className="ml-[220px] pt-14 min-h-screen">
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
