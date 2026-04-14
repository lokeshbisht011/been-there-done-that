import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";

export async function PATCH(req, { params }) {
  try {
    // 🔐 auth check
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: "Activity id is required" },
        { status: 400 }
      );
    }

    const body = await req.json();

    // 🧠 Build SAFE partial update object
    const data = {};

    // basics
    if (body.title !== undefined) data.title = body.title;
    if (body.summary !== undefined) data.summary = body.summary;
    if (body.location !== undefined) data.location = body.location;
    if (body.date !== undefined) data.date = body.date;
    if (body.coverImageUrl !== undefined)
      data.coverImageUrl = body.coverImageUrl;

    // story
    if (body.story !== undefined) data.story = body.story;

    // gallery
    if (body.gallery !== undefined) data.gallery = body.gallery;

    // extras
    if (body.tips !== undefined) data.tips = body.tips;
    if (body.favoriteMoments !== undefined)
      data.favoriteMoments = body.favoriteMoments;
    if (body.tags !== undefined) data.tags = body.tags;

    // visibility
    if (body.visibility !== undefined) data.visibility = body.visibility;

    // 🚫 prevent empty updates
    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { error: "No valid fields provided" },
        { status: 400 }
      );
    }

    // ✅ verify activity exists & belongs to user
    const existing = await prisma.activity.findFirst({
      where: {
        id,
        userId: session.user.id,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Activity not found" },
        { status: 404 }
      );
    }

    // ✨ update
    const activity = await prisma.activity.update({
      where: { id },
      data,
    });

    // ✅ return consistent shape for frontend
    return NextResponse.json({
      success: true,
      activity,
    });
  } catch (err) {
    console.error("PATCH /activities error:", err);

    return NextResponse.json(
      { error: "Failed to update activity" },
      { status: 500 }
    );
  }
}
