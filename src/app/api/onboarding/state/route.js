import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth-options";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: {
      onboardingStep: true,
      username: true,
    },
  });

  const completed = user.onboardingStep >= 2;

  return NextResponse.json({
    step: user.onboardingStep,
    completed,
    username: user.username,
  });
}
