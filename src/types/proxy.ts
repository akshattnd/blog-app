import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const { pathname } = request.nextUrl;

  const isAuthPage =
    pathname === "/sign-in" ||
    pathname === "/sign-up";

  const isProtectedPage =
    pathname === "/" ||
    pathname === "/dashboard" ||
    pathname.startsWith("/posts/");

  // Logged-in user should not access sign-in/sign-up
  if (session && isAuthPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Guest user should not access protected pages
  if (!session && isProtectedPage) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard",
    "/posts/:path*",
    "/sign-in",
    "/sign-up",
  ],
};