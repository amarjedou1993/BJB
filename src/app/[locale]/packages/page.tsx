import { alts } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export async function generateMetadata({ params }: PageProps<"/[locale]/packages">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "packages" });
  return { alternates: alts(locale, "/packages"), title: t("h"), description: t("sub") };
}

export default async function Page({ params }: PageProps<"/[locale]/packages">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="packages" />;
}
