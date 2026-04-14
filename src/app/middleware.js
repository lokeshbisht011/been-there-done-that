import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const url = req.nextUrl;

  // Not logged in → allow
  if (!token) return NextResponse.next();

  // Already setting username → allow
  if (url.pathname.startsWith("/onboarding/username")) {
    return NextResponse.next();
  }

  // Logged in but no username → force onboarding
  if (!token.username) {
    return NextResponse.redirect(
      new URL("/onboarding/username", req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next|login|favicon.ico).*)",
  ],
};
