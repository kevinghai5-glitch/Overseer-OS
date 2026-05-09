import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { awardXP } from "@/lib/gamification";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [projects, metrics] = await Promise.all([
    prisma.businessProject.findMany({
      where: { userId: session.user.id },
      include: { metrics: { orderBy: { date: "desc" }, take: 10 } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.businessMetric.findMany({
      where: {
        userId: session.user.id,
        date: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
      },
      orderBy: { date: "desc" },
    }),
  ]);

  return NextResponse.json({ projects, metrics });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { action, ...data } = await req.json();

  if (action === "project") {
    const project = await prisma.businessProject.create({
      data: {
        userId: session.user.id,
        name: data.name,
        description: data.description,
        revenue: data.revenue || 0,
        target: data.target,
        status: data.status || "ACTIVE",
      },
    });
    return NextResponse.json({ project }, { status: 201 });
  }

  if (action === "metric") {
    const metric = await prisma.businessMetric.create({
      data: {
        userId: session.user.id,
        projectId: data.projectId,
        type: data.type,
        value: parseFloat(data.value),
        note: data.note,
        date: data.date ? new Date(data.date) : new Date(new Date().toISOString().split("T")[0]),
      },
    });

    await awardXP(session.user.id, 15, "BUSINESS_ACTION", `Business: ${data.type}`);
    return NextResponse.json({ metric }, { status: 201 });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
