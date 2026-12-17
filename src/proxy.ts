import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { getSessionCookie } from "better-auth/cookies";
import { routing } from "./i18n/routing";
import { slugState } from "./lib/slug-check";

const intl = createMiddleware(routing);

// Quick check before the page renders: no session cookie means straight to sign-in.
// The page itself still checks the session and the role (see AuthGate).
const PRIVATE = /^\/(fr|ar|en)\/(client|admin)(\/|$)/;

// MAINTENANCE_MODE=1 shows the maintenance page (503) for every page while an update runs.
const LOCALE = /^\/(fr|ar|en)(\/|$)/;

// A case study address no showcase uses, or a draft for a visitor with no session: a real 404
// (the not-found page) before anything streams. The page still checks that a draft's viewer is team.
const CASE = /^\/(fr|ar|en)\/work\/([^/]+)\/?$/;

export default async function proxy(request: NextRequest) {
  if (process.env.MAINTENANCE_MODE === "1") {
    const l = request.nextUrl.pathname.match(LOCALE)?.[1] ?? "fr";
    if (!request.nextUrl.pathname.startsWith(`/${l}/maintenance`)) {
      const to = request.nextUrl.clone();
      to.pathname = `/${l}/maintenance`;
      to.search = "";
      return NextResponse.rewrite(to, { status: 503, headers: { "Retry-After": "300" } });
    }
  }
  const c = request.nextUrl.pathname.match(CASE);
  const state = c ? await slugState(safeDecode(c[2])) : "live";
  if (c && (state === "none" || (state === "draft" && !getSessionCookie(request)))) {
    const to = request.nextUrl.clone();
    to.pathname = `/${c[1]}/work/${c[2]}/not-found`;
    return NextResponse.rewrite(to, { status: 404 });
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

function safeDecode(s: string) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}
