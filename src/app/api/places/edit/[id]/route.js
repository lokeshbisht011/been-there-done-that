import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";

export async function PATCH(req, { params }) {
  try {
    // ✅ auth check
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ❗ params is NOT async
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ error: "Missing place id" }, { status: 400 });
    }

    // ✅ safe body parse
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    // ✅ build partial update object (prevents overwriting with undefined)
    const data = {};

    if (body.title !== undefined) data.title = body.title;
    if (body.subtitle !== undefined) data.subtitle = body.subtitle;
    if (body.coverImageUrl !== undefined)
      data.coverImageUrl = body.coverImageUrl;
    if (body.location !== undefined) data.location = body.location;
    if (body.story !== undefined) data.story = body.story;
    if (body.activities !== undefined) data.activities = body.activities;
    if (body.gallery !== undefined) data.gallery = body.gallery;
    if (body.timeline !== undefined) data.timeline = body.timeline;
    if (body.visitMeta !== undefined) data.visitMeta = body.visitMeta;
    if (body.visibility !== undefined) data.visibility = body.visibility;
    if (body.tips !== undefined) data.tips = body.tips;
    if (body.favoriteMoments !== undefined)
      data.favoriteMoments = body.favoriteMoments;
    if (body.tags !== undefined) data.tags = body.tags;

    // ✅ update
    const place = await prisma.place.update({
      where: {
        id,
        userId: session.user.id, // ownership guard
      },
      data,
    });

    return NextResponse.json({
      success: true,
      place,
    });
  } catch (error) {
    console.error("PATCH /places error:", error);

    // ✅ Prisma not found
    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "Place not found or not owned by user" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: "Failed to update place" },
      { status: 500 }
    );
  }
}
