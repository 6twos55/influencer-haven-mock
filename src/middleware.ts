import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  if (
    path.startsWith("/_next/") ||
    path.startsWith("/api/") ||
    path.startsWith("/favicon") ||
    path.includes(".") ||
    path.startsWith("/static/") ||
    path.startsWith("/public/")
  ) {
    return NextResponse.next();
  }

  const publicPaths = [
    "/",
    "/signin",
    "/signup",
    "/discover",
    "/influencers",
    "/forgot_password",
    "/reset-password",
    "/redirect",
    "/privacy",
    "/terms-and-condition",
  ];

  const isPublicPath = publicPaths.includes(path) || path.startsWith("/user/");

  const token = request.cookies.get("Access")?.value;
  const expirationDate = request.cookies.get("expiresIn")?.value;

  const hasCookies = token && expirationDate;

  if (!hasCookies) {
    if (!isPublicPath) {
      return NextResponse.redirect(new URL("/signin", request.url));
    }
    return NextResponse.next();
  }

  const expirationInMs = parseInt(expirationDate) * 1000;
  const currentTime = Date.now();

  const isTokenValid = currentTime < expirationInMs;

  if (!isPublicPath && !isTokenValid) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  if ((path === "/signin") && isTokenValid) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api (API routes)
     * - _next (Next.js internals)
     * - favicon.ico
     * - Files with extensions (images, css, js, etc.)
     */
    "/((?!api|_next|favicon.ico)(?!.*\\.).*)",
  ],
};
