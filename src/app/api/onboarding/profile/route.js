import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    // 1. Auth check
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // 2. Parse & validate input
    const body = await req.json();
    const rawUsername = body?.username?.trim();
    const name = body?.name?.trim();
    const bio = body?.bio?.trim() || null;

    const username = rawUsername
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9_]/g, "");

    if (!name) {
      return NextResponse.json(
        { message: "Display name is required" },
        { status: 400 }
      );
    }

    if (name.length > 60) {
      return NextResponse.json(
        { message: "Display name is too long" },
        { status: 400 }
      );
    }

    if (bio && bio.length > 160) {
      return NextResponse.json(
        { message: "Bio must be under 160 characters" },
        { status: 400 }
      );
    }

    // 3. Update user profile + onboarding progress
    const user = await prisma.user.update({
      where: { email: session.user.email },
      data: {
        username,
        name,
        bio,
        onboardingStep: Math.max(2),
        onboardingDone: true
      },
    });

    // 4. Success response
    return NextResponse.json({
      success: true,
      user
    });
  } catch (error) {
    console.error("ONBOARDING_PROFILE_ERROR", error);

    return NextResponse.json(
      { message: "Something went wrong while saving your profile" },
      { status: 500 }
    );
  }
}
