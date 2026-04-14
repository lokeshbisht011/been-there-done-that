import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth-options";

function isValidItemRefs(refs) {
  if (!Array.isArray(refs)) return false;
  return refs.every(
    (r) =>
      r &&
      typeof r === "object" &&
      (r.type === "place" || r.type === "activity") &&
      typeof r.id === "string" &&
      r.id.length === 24
  );
}

/** GET — list current user's collections */
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const collections = await prisma.collection.findMany({
      where: {
        user: { email: session.user.email },
      },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json({ collections });
  } catch (error) {
    console.error("Collections list error:", error);
    return NextResponse.json(
      { error: "Failed to list collections" },
      { status: 500 }
    );
  }
}

/** POST — create collection */
export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const title = typeof body.title === "string" ? body.title.trim().slice(0, 100) : "";
    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const description =
      typeof body.description === "string" ? body.description.trim().slice(0, 500) : null;
    const coverImageUrl =
      typeof body.coverImageUrl === "string" ? body.coverImageUrl : null;
    const itemRefs = isValidItemRefs(body.itemRefs) ? body.itemRefs : [];

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const collection = await prisma.collection.create({
      data: {
        userId: user.id,
        title,
        description: description || undefined,
        coverImageUrl: coverImageUrl || undefined,
        itemRefs,
      },
    });

    return NextResponse.json({ success: true, collection });
  } catch (error) {
    console.error("Collection create error:", error);
    return NextResponse.json(
      { error: "Failed to create collection" },
      { status: 500 }
    );
  }
}
