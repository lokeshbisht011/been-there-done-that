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

async function getCollectionAndUser(id) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return { session: null, user: null, collection: null };

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true },
  });
  if (!user) return { session, user: null, collection: null };

  const collection = await prisma.collection.findFirst({
    where: { id, userId: user.id },
  });
  return { session, user, collection };
}

/** PATCH — update collection */
export async function PATCH(req, { params }) {
  try {
    const { id } = await params;
    const { session, collection } = await getCollectionAndUser(id);

    if (!session || !collection) {
      return NextResponse.json({ error: "Unauthorized or not found" }, { status: 401 });
    }

    const body = await req.json();
    const data = {};

    if (typeof body.title === "string") {
      const t = body.title.trim().slice(0, 100);
      if (t) data.title = t;
    }
    if (typeof body.description === "string") {
      data.description = body.description.trim().slice(0, 500) || null;
    }
    if (typeof body.coverImageUrl === "string") {
      data.coverImageUrl = body.coverImageUrl;
    }
    if (isValidItemRefs(body.itemRefs)) {
      data.itemRefs = body.itemRefs;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json({ error: "No valid fields to update" }, { status: 400 });
    }

    const updated = await prisma.collection.update({
      where: { id },
      data,
    });

    return NextResponse.json({ success: true, collection: updated });
  } catch (error) {
    console.error("Collection update error:", error);
    return NextResponse.json(
      { error: "Failed to update collection" },
      { status: 500 }
    );
  }
}

/** DELETE — delete collection */
export async function DELETE(req, { params }) {
  try {
    const { id } = await params;
    const { session, collection } = await getCollectionAndUser(id);

    if (!session || !collection) {
      return NextResponse.json({ error: "Unauthorized or not found" }, { status: 401 });
    }

    await prisma.collection.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Collection delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete collection" },
      { status: 500 }
    );
  }
}
