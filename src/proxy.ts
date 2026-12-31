import { NextResponse, type NextRequest } from "next/server";
// Next.js 16: middleware is now `proxy`. Cookie presence check only —
// role/blocked enforcement happens in the client guards (which read the
// authoritative BetterAuth session) plus the Express API authorization.
export function proxy(request: NextRequest) {
  // Never guard BetterAuth endpoints (not in the matcher below, belt-and-braces).
  if (request.nextUrl.pathname.startsWith("/api/auth/")) return NextResponse.next();
  const has = ["better-auth.session_token","__Secure-better-auth.session_token"].some(n=>request.cookies.has(n));
  if (!has) {
    const url = new URL("/signin", request.url);
    url.searchParams.set("callbackUrl", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/services/:id", "/dashboard/:path*"] };
