import { createUploadthing } from "uploadthing/next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { prisma } from "@/lib/prisma";

const f = createUploadthing();

export const uploadRouter = {
  avatarImage: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  })
    .middleware(async () => {
      const session = await getServerSession(authOptions);
      if (!session?.user?.email) throw new Error("Unauthorized");

      return { email: session.user.email };
    })
    .onUploadComplete(async ({ file, metadata }) => {
      await prisma.user.update({
        where: { email: metadata.email },
        data: { avatar: file.ufsUrl },
      });

      return { ufsUrl: file.ufsUrl };
    }),

  bannerImage: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  })
    .middleware(async () => {
      const session = await getServerSession(authOptions);

      if (!session?.user?.email) {
        throw new Error("UNAUTHORIZED");
      }

      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true },
      });

      return { userId: user.id };
    })
    .onUploadComplete(async ({ file, metadata }) => {
      await prisma.user.update({
        where: { id: metadata.userId },
        data: { bannerImage: file.ufsUrl },
      });

      return { ufsUrl: file.ufsUrl };
    }),
  coverImage: f({
    image: { maxFileSize: "2MB", maxFileCount: 1 },
  })
    .middleware(async () => {
      const session = await getServerSession(authOptions);
      if (!session?.user?.email) throw new Error("Unauthorized");

      return {};
    })
    .onUploadComplete(async ({ file }) => {
      return { ufsUrl: file.ufsUrl };
    }),
  galleryImage: f({
    image: { maxFileSize: "2MB", maxFileCount: 1 },
  })
    .middleware(async () => {
      const session = await getServerSession(authOptions);
      if (!session?.user?.email) throw new Error("Unauthorized");

      return {};
    })
    .onUploadComplete(async ({ file }) => {
      return { ufsUrl: file.ufsUrl };
    }),
};
