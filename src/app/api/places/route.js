import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";

/**
 * Create a URL-safe slug
 */
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

/**
 * Ensure slug uniqueness per user
 */
async function generateUniqueSlug(base, userId) {
  let slug = base;
  let counter = 1;

  while (
    await prisma.place.findFirst({
      where: { slug, userId },
      select: { id: true },
    })
  ) {
    slug = `${base}-${counter++}`;
  }

  return slug;
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { location, visitMeta, story, coverImageUrl } = body;

    // Basic validation
    if (!location?.title || !location?.lat || !location?.lng) {
      return NextResponse.json(
        { error: "Invalid location data" },
        { status: 400 }
      );
    }

    const baseSlug = slugify(location.title);
    const slug = await generateUniqueSlug(baseSlug, session.user.id);

    const place = await prisma.place.create({
      data: {
        slug,
        title: location.title,
        subtitle: location.address ?? null,

        coverImageUrl: coverImageUrl ?? null,
        coverBlurhash: null,

        location: location,

        visitMeta: visitMeta ?? {},
        story: story ?? {},

        activities: [],
        timeline: [],
        gallery: [],
        favoriteMoments: [],
        tags: [],

        visibility: "public",
        deletedAt: null,

        userId: session.user.id,
      },
    });

    return NextResponse.json({ place });
  } catch (error) {
    console.error("Create place error:", error);

    return NextResponse.json(
      { error: "Failed to create place" },
      { status: 500 }
    );
  }
}
