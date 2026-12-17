import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";
import { SignedInSkip } from "@/components/session-follow";

export const metadata: Metadata = { title: "Team sign in" };

export default async function Page({ params }: PageProps<"/[locale]/sign-in/team">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Board name="sign-in-live" props={{"view": "team"}} />
      <SignedInSkip locale={locale} />
    </>
  );
}
