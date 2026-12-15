import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Legal } from "@/components/legal";

export async function generateMetadata({ params }: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.terms" });
  return { title: t("h") };
}

export default async function Page({ params }: PageProps<"/[locale]/terms">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.terms");
  return <Legal title={t("h")} updated={t("updated")} body={t.raw("body") as [string, string][]} />;
}
