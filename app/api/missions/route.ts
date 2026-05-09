import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { awardXP } from "@/lib/gamification";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const status = searchParams.get("status");

  const missions = await prisma.mission.findMany({
    where: {
      userId: session.user.id,
      ...(type && { type: type as any }),
      ...(status && { status: status as any }),
    },
    orderBy: [{ priority: "desc" }, { createdAt: "desc" }],
  });

  return NextResponse.json({ missions });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await req.json();

  const mission = await prisma.mission.create({
    data: {
      userId: session.user.id,
      title: data.title,
      description: data.description,
      category: data.category || "PERSONAL",
      priority: data.priority || "MEDIUM",
      deadline: data.deadline ? new Date(data.deadline) : null,
      xpReward: data.xpReward || 50,
      type: data.type || "DAILY",
      status: "NOT_STARTED",
    },
  });

  return NextResponse.json({ mission }, { status: 201 });
}

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, status, ...data } = await req.json();

  const existing = await prisma.mission.findFirst({
    where: { id, userId: session.user.id },
  });

  if (!existing) return NextResponse.json({ error: "Mission not found" }, { status: 404 });

  const mission = await prisma.mission.update({
    where: { id },
    data: {
      ...data,
      ...(status && { status }),
      ...(status === "COMPLETED" && { completedAt: new Date() }),
    },
  });

  // Award XP if completed
  if (status === "COMPLETED" && existing.status !== "COMPLETED") {
    await awardXP(session.user.id, existing.xpReward, "MISSION_COMPLETE", `Completed: ${existing.title}`);
  }

  return NextResponse.json({ mission });
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await prisma.mission.deleteMany({ where: { id, userId: session.user.id } });
  return NextResponse.json({ success: true });
}
