import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth-options";

const MAX_FEATURED = 12;

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const featuredPlaceIds = Array.isArray(body.featuredPlaceIds)
      ? body.featuredPlaceIds.filter((id) => typeof id === "string" && id.length === 24).slice(0, MAX_FEATURED)
      : undefined;
    const featuredActivityIds = Array.isArray(body.featuredActivityIds)
      ? body.featuredActivityIds.filter((id) => typeof id === "string" && id.length === 24).slice(0, MAX_FEATURED)
      : undefined;

    const updateData = {};
    if (featuredPlaceIds !== undefined) updateData.featuredPlaceIds = featuredPlaceIds;
    if (featuredActivityIds !== undefined) updateData.featuredActivityIds = featuredActivityIds;

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: "Provide featuredPlaceIds and/or featuredActivityIds" },
        { status: 400 }
      );
    }

    const user = await prisma.user.update({
      where: { email: session.user.email },
      data: updateData,
      select: {
        featuredPlaceIds: true,
        featuredActivityIds: true,
      },
    });

    return NextResponse.json({ success: true, ...user });
  } catch (error) {
    console.error("Featured update error:", error);
    return NextResponse.json(
      { error: "Failed to update featured" },
      { status: 500 }
    );
  }
}
