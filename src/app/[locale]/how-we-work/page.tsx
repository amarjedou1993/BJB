import { alts } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export async function generateMetadata({ params }: PageProps<"/[locale]/how-we-work">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.how" });
  return { alternates: alts(locale, "/how-we-work"), title: t("k"), description: t("h") };
}

export default async function Page({ params }: PageProps<"/[locale]/how-we-work">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="how-we-work" />;
}
