import { alts } from "@/lib/seo";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export async function generateMetadata({ params }: PageProps<"/[locale]/client-space">): Promise<Metadata> {
  const { locale } = await params;
  return { title: "Client space", alternates: alts(locale, "/client-space") };
}

export default async function Page({ params }: PageProps<"/[locale]/client-space">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="client-space" />;
}
