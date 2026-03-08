import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";
import { NextRequest, NextResponse } from "next/server";

const { auth } = NextAuth(authConfig);

/**
 * Route protection proxy for Next.js 16.
 * Replaces middleware.ts — checks NextAuth session for protected routes.
 *
 * Public routes (no auth required):
 *  - /login and all (auth) routes
 *  - /transparency/* (public transparency portal)
 *  - /api/* (API routes handle their own auth)
 *  - Static assets (_next, favicon, etc.)
 *
 * Protected routes (require valid session):
 *  - All (dashboard) routes
 */

const publicPaths = [
  "/register",
  "/forgot-password",
  "/transparency",
  "/api",
  "/_next",
  "/favicon.ico",
  "/images",
  "/fonts",
];

function isPublicPath(pathname: string): boolean {
  return publicPaths.some(
    (path) => pathname === path || pathname.startsWith(path + "/")
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // For login page — redirect authenticated users to their dashboard
  if (pathname === "/login") {
    const session = await auth();
    if (session?.user) {
      const role = (session.user as { role?: string }).role;
      const destination = getRoleLanding(role);
      return NextResponse.redirect(new URL(destination, request.url));
    }
    return NextResponse.next();
  }

  // Allow all other public paths through without auth check
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  // For all other routes, check authentication
  const session = await auth();

  if (!session?.user) {
    // Not authenticated — redirect to login
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Authenticated — allow through
  return NextResponse.next();
}

/** Map role to default landing page */
function getRoleLanding(role?: string): string {
  switch (role) {
    case "super_admin":
    case "secretary":
    case "director":
    case "analyst":
      return "/national";
    case "dc":
    case "uno":
    case "sso":
      return "/district";
    case "tcb_manager":
      return "/tcb";
    case "field_officer":
      return "/field-officer";
    case "beneficiary":
      return "/beneficiary-portal";
    default:
      return "/national";
  }
}

export const config = {
  matcher: [
    /*
     * Match all paths except static files and Next.js internals.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
