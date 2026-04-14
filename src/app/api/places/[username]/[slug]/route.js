import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { prisma } from "@/lib/prisma";

export async function GET(req, { params }) {
  const { username, slug } = await params;

  const session = await getServerSession(authOptions);

  // 1️⃣ Find the user by username
  const user = await prisma.user.findUnique({
    where: { username },
    select: { id: true, username: true },
  });

  if (!user) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // 2️⃣ Find place by (userId + slug)
  const place = await prisma.place.findFirst({
    where: {
      slug,
      userId: user.id,
      // deletedAt: null,
    },
    include: {
      user: {
        select: { id: true, username: true },
      },
    },
  });

  if (!place) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const isOwner = session?.user?.email === user.email;

  if (!isOwner && place.visibility !== "public") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({
    place,
    isOwner,
  });
}
