import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    // 1. Auth check
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Parse body safely
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON body" },
        { status: 400 }
      );
    }

    const rawUsername = body?.username;

    if (!rawUsername) {
      return NextResponse.json(
        { success: false, error: "Username is required" },
        { status: 400 }
      );
    }

    // 3. Normalize & validate
    const username = rawUsername
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9_]/g, "");

    if (username.length < 3) {
      return NextResponse.json(
        { success: false, error: "Username must be at least 3 characters" },
        { status: 400 }
      );
    }

    if (username.length > 20) {
      return NextResponse.json(
        { success: false, error: "Username must be under 20 characters" },
        { status: 400 }
      );
    }

    // 4. Ensure username is still available (race protection)
    const existing = await prisma.user.findUnique({
      where: { username },
      select: { id: true },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: "Username already taken" },
        { status: 409 }
      );
    }

    // 5. Update user
    await prisma.user.update({
      where: { email: session.user.email },
      data: {
        username,
        onboardingStep: 1,
      },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Username set error:", err);

    // Prisma unique constraint (extra safety)
    if (err?.code === "P2002") {
      return NextResponse.json(
        { success: false, error: "Username already taken" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
