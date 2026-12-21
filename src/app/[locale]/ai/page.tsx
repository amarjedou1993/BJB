import { alts } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export async function generateMetadata({ params }: PageProps<"/[locale]/ai">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.ai" });
  return { alternates: alts(locale, "/ai"), title: t("k"), description: t("h") };
}

export default async function Page({ params }: PageProps<"/[locale]/ai">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="ai" mobile="mobile-ai" lazy />;
}
