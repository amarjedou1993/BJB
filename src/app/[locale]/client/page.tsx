import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export const metadata: Metadata = { title: "Client space" };

export default async function Page({ params }: PageProps<"/[locale]/client">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="client" mobile="mobile-client" />;
}
