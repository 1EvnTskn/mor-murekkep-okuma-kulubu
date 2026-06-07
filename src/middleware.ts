import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionTokenEdge } from "@/lib/auth-edge";

const PROTECTED_API = ["/api/blog", "/api/upload", "/api/quotes", "/api/authors", "/api/settings", "/api/pages"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPanel = pathname.startsWith("/panel");
  const isLogin = pathname === "/panel/giris";
  const isProtectedApi = PROTECTED_API.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );

  if (!isPanel && !isProtectedApi) {
    return NextResponse.next();
  }

  if (isLogin) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const valid = token ? await verifySessionTokenEdge(token) : false;

  if (!valid) {
    if (isProtectedApi) {
      return NextResponse.json({ error: "Yetkisiz erişim. Giriş yapın." }, { status: 401 });
    }

    const loginUrl = new URL("/panel/giris", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/panel/:path*", "/api/blog/:path*", "/api/upload", "/api/quotes", "/api/authors", "/api/settings", "/api/pages/:path*"],
};
