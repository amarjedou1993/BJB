import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { getSessionCookie } from "better-auth/cookies";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// Quick check before the page renders: no session cookie means straight to sign-in.
// The page itself still checks the session and the role (see AuthGate).
const PRIVATE = /^\/(fr|ar|en)\/(client|admin)(\/|$)/;

// MAINTENANCE_MODE=1 shows the maintenance page (503) for every page while an update runs.
const LOCALE = /^\/(fr|ar|en)(\/|$)/;

export default function proxy(request: NextRequest) {
  if (process.env.MAINTENANCE_MODE === "1") {
    const l = request.nextUrl.pathname.match(LOCALE)?.[1] ?? "fr";
    if (!request.nextUrl.pathname.startsWith(`/${l}/maintenance`)) {
      const to = request.nextUrl.clone();
      to.pathname = `/${l}/maintenance`;
      to.search = "";
      return NextResponse.rewrite(to, { status: 503, headers: { "Retry-After": "300" } });
    }
  }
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
