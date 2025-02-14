import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  console.log("is this path protected?", path)

  const publicPaths = [
    "/",
    "/signin",
    "/signup",
    "/discover",
    "/forgot-password",
    "/redirect",
    "/privacy",
    "/terms-and-condition",
  ];

  const isPublicPath = publicPaths.includes(path);

  const token = request.cookies.get("Access")?.value;
  const expirationDate = request.cookies.get("expiresIn")?.value;

  const expirationInMs = expirationDate
    ? parseInt(expirationDate) * 1000
    : null;

  const isTokenValid = token && expirationInMs && Date.now() < expirationInMs;
  console.log("IS user authenticated");
  console.log(isTokenValid);

  if (!isPublicPath && !isTokenValid) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  if (path === "/signin" && isTokenValid) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (path === "/signup" && isTokenValid) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - Public assets (all files and folders inside /public)
     */
    // "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*).*)",
  ],
};
