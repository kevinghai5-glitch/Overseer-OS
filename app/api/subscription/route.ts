import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const subscription = await prisma.subscription.findUnique({
    where: { userId: session.user.id },
    select: {
      plan: true,
      status: true,
      stripeCurrentPeriodEnd: true,
      stripeSubscriptionId: true,
    },
  });

  return NextResponse.json({
    plan: subscription?.plan || "FREE",
    status: subscription?.status || "ACTIVE",
    periodEnd: subscription?.stripeCurrentPeriodEnd || null,
    hasSubscription: !!subscription?.stripeSubscriptionId,
  });
}
