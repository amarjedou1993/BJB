import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { getSessionCookie } from "better-auth/cookies";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// Quick check before the page renders: no session cookie means straight to sign-in.
// The page itself still checks the session and the role (see AuthGate).
const PRIVATE = /^\/(fr|ar|en)\/(client|admin)(\/|$)/;

export default function proxy(request: NextRequest) {
  const m = request.nextUrl.pathname.match(PRIVATE);
  if (m && !getSessionCookie(request)) {
    const to = request.nextUrl.clone();
    to.pathname = `/${m[1]}/${m[2] === "admin" ? "sign-in/team" : "sign-in"}`;
    to.search = "";
    return NextResponse.redirect(to);
  }
  return intl(request);
}

export const config = {
  // Every path except API routes, developer pages, Next.js internals and files with an extension.
  matcher: "/((?!api|dev|_next|_vercel|.*\\..*).*)",
};
