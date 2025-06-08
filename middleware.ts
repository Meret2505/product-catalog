import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/admin/login"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only apply to /admin pages
  if (pathname.startsWith("/admin") && !PUBLIC_PATHS.includes(pathname)) {
    const token = req.cookies.get("token")?.value;

    if (!token) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }
  if (pathname.startsWith("/admin") && PUBLIC_PATHS.includes(pathname)) {
    const token = req.cookies.get("token")?.value;

    if (token) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/vpn";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
