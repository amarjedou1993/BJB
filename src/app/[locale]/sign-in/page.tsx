import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export const metadata: Metadata = { title: "Sign in" };

export default async function Page({ params }: PageProps<"/[locale]/sign-in">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="sign-in" mobile="sign-in" mobileProps={{"phone": "yes"}} />;
}
