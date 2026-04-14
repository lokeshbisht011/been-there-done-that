import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { getPostAuthRedirect } from "@/lib/getPostAuthRedirect";
import SignInClient from "@/components/signin/SignInClient";
import { authOptions } from "@/lib/auth-options";

export default async function SignInPage() {
  const session = await getServerSession(authOptions);

  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (user) {
      redirect(getPostAuthRedirect(user));
    }
  }

  return <SignInClient />;
}
