import ProfileClient from "@/components/profile/ProfileClient";
import { authOptions } from "@/lib/auth-options";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { Suspense } from "react";

async function ProfileContent({ username }) {
  const session = await getServerSession(authOptions);

  const user = await prisma.user.findUnique({
    where: { username },
    include: {
      places: {
        where: { deletedAt: null },
      },
      activities: {
        where: { deletedAt: null },
      },
      badges: true,
      socials: true,
      collections: true,
    },
  });

  if (!user) notFound();

  const isOwner = session?.user?.email === user.email;

  return (
    <ProfileClient
      initialUser={user}
      isOwner={isOwner}
      username={username}
    />
  );
}


export default async function ProfilePage({ params }) {
  const { username } = await params;
  return (
    <main className="pb-24">
      <Suspense fallback={<ProfileSkeleton />}>
        <ProfileContent username={username} />
      </Suspense>
    </main>
  );
}

function ProfileSkeleton() {
  return (
    <div className="max-w-5xl mx-auto animate-pulse">
      <div className="h-56 bg-muted rounded-xl mb-6" />
      <div className="h-8 w-48 bg-muted rounded mb-4" />
      <div className="h-4 w-72 bg-muted rounded mb-10" />

      <div className="space-y-10">
        <div className="h-40 bg-muted rounded-xl" />
        <div className="h-40 bg-muted rounded-xl" />
        <div className="h-64 bg-muted rounded-xl" />
      </div>
    </div>
  );
}
