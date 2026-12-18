import { headers } from "next/headers";
import { connection } from "next/server";
import { forbidden } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { auth } from "@/lib/auth";
import { SessionFollow } from "@/components/session-follow";

/**
 * Shows its children only to a signed-in user with one of the given roles.
 * Someone signed out goes to the sign-in page; someone signed in with another account (a client on
 * the studio) goes to their own space, since a browser holds one sign-in for every tab. Any other
 * role sees the 403 page. Use it inside <Suspense>: it reads the request.
 */
export async function AuthGate({
  locale,
  roles,
  signIn,
  children,
}: {
  locale: string;
  roles: string[];
  signIn: "/sign-in" | "/sign-in/team";
  children: React.ReactNode;
}) {
  // The session check reads the current time (expiry), so it must run per request.
  await connection();
  const session = await auth.api.getSession({ headers: await headers() });
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session) redirect({ href: signIn, locale });
  if (role === "client" && !roles.includes(role)) redirect({ href: "/client", locale });
  if ((role === "team" || role === "admin") && !roles.includes(role)) redirect({ href: "/admin", locale });
  if (!role || !roles.includes(role)) forbidden();
  return (
    <>
      {children}
      <SessionFollow userId={session!.user.id} locale={locale} signIn={signIn} />
    </>
  );
}
