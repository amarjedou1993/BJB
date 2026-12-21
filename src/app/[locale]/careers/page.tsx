import { alts } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";
import { getPublicSite } from "@/lib/site-content";

export async function generateMetadata({ params }: PageProps<"/[locale]/careers">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.careers" });
  return { alternates: alts(locale, "/careers"), title: t("k"), description: t("h") };
}

/** The Careers page: the open roles from the studio, how hiring works, and the apply form. */
export default async function Page({ params }: PageProps<"/[locale]/careers">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const site = await getPublicSite();
  return <Board name="careers" props={{ jobs: site?.jobs ?? [] }} />;
}
