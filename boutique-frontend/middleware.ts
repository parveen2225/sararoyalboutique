import { NextRequest, NextResponse } from "next/server";

const ADMIN_COOKIE_NAME = "admin_session";

const isAuthPage = (pathname: string) => pathname === "/admin/login";
const isAdminRoute = (pathname: string) => pathname.startsWith("/admin");

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!isAdminRoute(pathname)) return NextResponse.next();

  const isAuthenticated = request.cookies.get(ADMIN_COOKIE_NAME)?.value === "authenticated";

  if (!isAuthenticated && !isAuthPage(pathname)) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (isAuthenticated && isAuthPage(pathname)) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
