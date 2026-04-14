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
    await prisma.activity.findFirst({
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

    const {
      title,
      date,
      location,
      coverImageUrl,
    } = body;

    console.log(title)

    if (!title || typeof title !== "string" || !title.trim()) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const baseSlug = slugify(title);
    const slug = await generateUniqueSlug(baseSlug, session.user.id);

    const activity = await prisma.activity.create({
      data: {
        title: title.trim(),
        slug,

        coverImageUrl: coverImageUrl?.trim() || null,
        date: date || null,
        location: location || null,
        visibility: "public",

        summary: "",
        gallery: [],
        favoriteMoments: [],
        tags: [],
        tips: {},

        story: {},

        userId: session.user.id,
        deletedAt: null
      },
    });

    return NextResponse.json({ activity });
  } catch (error) {
    console.error("Create activity error:", error);

    return NextResponse.json(
      { error: "Failed to create activity" },
      { status: 500 }
    );
  }
}
