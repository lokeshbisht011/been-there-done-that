import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";

export async function DELETE(req, { params }) {
    try {
      // ✅ auth check
      const session = await getServerSession(authOptions);
      if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
  
      const { id } = await params;
  
      if (!id) {
        return NextResponse.json({ error: "Missing place id" }, { status: 400 });
      }
  
      // ✅ soft delete (recommended)
      const place = await prisma.place.update({
        where: {
          id,
          userId: session.user.id, // ownership guard
        },
        data: {
          deletedAt: new Date(),
        },
      });
  
      return NextResponse.json({
        success: true,
        place,
      });
    } catch (error) {
      console.error("DELETE /places error:", error);
  
      // ✅ Prisma not found
      if (error.code === "P2025") {
        return NextResponse.json(
          { error: "Place not found or not owned by user" },
          { status: 404 }
        );
      }
  
      return NextResponse.json(
        { error: "Failed to delete place" },
        { status: 500 }
      );
    }
  }