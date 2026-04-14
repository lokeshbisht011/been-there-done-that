import { authOptions } from "@/lib/auth-options";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function OnboardingLayout({ children }) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) redirect("/signin");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (user.onboardingDone) {
    redirect(`/${user.username}`);
  }

  return (
    <div className="min-h-screen bg-background">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/bg.png')",
        }}
      />

      {/* 🌑 Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/850" />

      <div className="mx-auto max-w-2xl px-4">{children}</div>
    </div>
  );
}
