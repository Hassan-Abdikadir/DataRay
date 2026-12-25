import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED_PREFIXES = [
  "/owner",
  "/company",
  "/product-manager",
  "/developer",
  "/finance",
  "/hr",
  "/customer",
  "/support",
  "/profile",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const requiresAuth = process.env.NEXT_PUBLIC_REQUIRE_AUTH === "true";
  const isProtected = PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );

  if (requiresAuth && isProtected) {
    const token = request.cookies.get("dataray_token")?.value;
    if (!token) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/owner/:path*",
    "/company/:path*",
    "/product-manager/:path*",
    "/developer/:path*",
    "/finance/:path*",
    "/hr/:path*",
    "/customer/:path*",
    "/support/:path*",
    "/profile/:path*",
  ],
};
