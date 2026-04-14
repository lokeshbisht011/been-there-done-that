import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth-options";

const THEME_PRESETS = ["ocean", "desert", "forest", "midnight", "vintage"];
const SECTION_IDS = ["hero", "map", "featured", "collections", "places", "activities", "badges"];

function isValidHex(s) {
  return typeof s === "string" && /^#([0-9A-Fa-f]{3}){1,2}$/.test(s);
}

function isValidProfileLayout(layout) {
  if (!Array.isArray(layout)) return false;
  return layout.every(
    (item) =>
      item && typeof item.id === "string" && SECTION_IDS.includes(item.id) && typeof item.visible === "boolean"
  );
}

/**
 * Validate and sanitize incoming profile data
 */
function sanitizeProfile(body) {
  const data = {};

  if (typeof body.name === "string") {
    data.name = body.name.trim().slice(0, 100);
  }

  if (typeof body.bio === "string") {
    data.bio = body.bio.trim().slice(0, 500);
  }

  if (typeof body.username === "string") {
    data.username = body.username.trim().toLowerCase();
  }

  if (typeof body.avatar === "string") {
    data.avatar = body.avatar;
  }
  if (typeof body.bannerImage === "string") {
    data.bannerImage = body.bannerImage;
  }
  // Legacy aliases
  if (typeof body.profilePicture === "string") {
    data.avatar = body.profilePicture;
  }
  if (typeof body.coverPicture === "string") {
    data.bannerImage = body.coverPicture;
  }

  if (typeof body.tagline === "string") {
    data.tagline = body.tagline.trim().slice(0, 120);
  }
  if (typeof body.homeBase === "string") {
    data.homeBase = body.homeBase.trim().slice(0, 100);
  }
  if (typeof body.currentlyIn === "string") {
    data.currentlyIn = body.currentlyIn.trim().slice(0, 100);
  }
  if (typeof body.travelStyle === "string") {
    data.travelStyle = body.travelStyle.trim().slice(0, 200);
  }

  if (THEME_PRESETS.includes(body.themePreset)) {
    data.themePreset = body.themePreset;
  }
  if (isValidHex(body.accentColor)) {
    data.accentColor = body.accentColor;
  }

  if (isValidProfileLayout(body.profileLayout)) {
    data.profileLayout = body.profileLayout;
  }

  if (Array.isArray(body.featuredPlaceIds)) {
    data.featuredPlaceIds = body.featuredPlaceIds
      .filter((id) => typeof id === "string" && id.length === 24)
      .slice(0, 12);
  }
  if (Array.isArray(body.featuredActivityIds)) {
    data.featuredActivityIds = body.featuredActivityIds
      .filter((id) => typeof id === "string" && id.length === 24)
      .slice(0, 12);
  }

  return data;
}

const profileSelect = {
  id: true,
  name: true,
  bio: true,
  username: true,
  bannerImage: true,
  avatar: true,
  tagline: true,
  homeBase: true,
  currentlyIn: true,
  travelStyle: true,
  accentColor: true,
  themePreset: true,
  profileLayout: true,
  featuredPlaceIds: true,
  featuredActivityIds: true,
};

/**
 * PATCH — preferred for autosave
 */
export async function PATCH(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const updateData = sanitizeProfile(body);

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: "No valid fields provided" },
        { status: 400 }
      );
    }

    const user = await prisma.user.update({
      where: { email: session.user.email },
      data: updateData,
      select: profileSelect,
    });

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error("Profile update error:", error);

    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}

/**
 * POST — keep for backward compatibility
 */
export async function POST(req) {
  return PATCH(req);
}
