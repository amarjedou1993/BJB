import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export const metadata: Metadata = { title: "Team sign in" };

export default async function Page({ params }: PageProps<"/[locale]/sign-in/team">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="sign-in" mobile="sign-in" props={{"view": "team"}} mobileProps={{"view": "team", "phone": "yes"}} />;
}
