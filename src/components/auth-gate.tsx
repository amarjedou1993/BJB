import { headers } from "next/headers";
import { forbidden } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { auth } from "@/lib/auth";

/**
 * Shows its children only to a signed-in user with one of the given roles.
 * Someone signed out goes to the sign-in page; someone signed in with another role (a client on
 * the admin) sees the 403 page. Use it inside <Suspense>: it reads the request.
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
  const session = await auth.api.getSession({ headers: await headers() });
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session) redirect({ href: signIn, locale });
  if (!role || !roles.includes(role)) forbidden();
  return <>{children}</>;
}
