import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get("limit") || "50");

  const entries = await prisma.moneyEntry.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" },
    take: limit,
  });

  return NextResponse.json({ entries });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await req.json();

  const entry = await prisma.moneyEntry.create({
    data: {
      userId: session.user.id,
      type: data.type,
      category: data.category || "OTHER",
      amount: parseFloat(data.amount),
      description: data.description,
      date: data.date ? new Date(data.date) : new Date(new Date().toISOString().split("T")[0]),
      recurring: data.recurring || false,
    },
  });

  return NextResponse.json({ entry }, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await prisma.moneyEntry.deleteMany({ where: { id, userId: session.user.id } });
  return NextResponse.json({ success: true });
}
