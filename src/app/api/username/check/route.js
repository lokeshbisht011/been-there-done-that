import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");

    // 1. Validate input
    if (!username || typeof username !== "string") {
      return NextResponse.json(
        {
          available: false,
          message: "USERNAME_REQUIRED",
        },
        { status: 400 }
      );
    }

    const normalized = username.toLowerCase().trim();

    // Optional: basic format validation
    if (normalized.length < 3) {
      return NextResponse.json(
        {
          available: false,
          message: "USERNAME_TOO_SHORT",
        },
        { status: 400 }
      );
    }

    // 2. Check DB
    const existing = await prisma.user.findUnique({
      where: { username: normalized },
      select: { id: true },
    });

    // 3. Success response
    return NextResponse.json(
      {
        available: !existing,
        message: existing ? "USERNAME_TAKEN" : "USERNAME_AVAILABLE",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Username check error:", error);

    // 4. Fallback server error
    return NextResponse.json(
      {
        available: false,
        message: "INTERNAL_SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}
