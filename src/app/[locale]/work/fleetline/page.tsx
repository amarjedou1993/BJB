import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export const metadata: Metadata = { title: "Fleetline" };

export default async function Page({ params }: PageProps<"/[locale]/work/fleetline">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="case-study" mobile="mobile-case" />;
}
