import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, timezone: true, dailyResetTime: true, aiTone: true },
  });

  return NextResponse.json({ user });
}

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, timezone, dailyResetTime, aiTone } = await req.json();

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      ...(name && { name }),
      ...(timezone && { timezone }),
      ...(dailyResetTime && { dailyResetTime }),
      ...(aiTone && { aiTone }),
    },
    select: { name: true, email: true, timezone: true, dailyResetTime: true, aiTone: true },
  });

  return NextResponse.json({ user });
}
