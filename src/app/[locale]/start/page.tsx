import { alts } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";
import { submitStart } from "./actions";

export async function generateMetadata({ params }: PageProps<"/[locale]/start">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "start" });
  return { alternates: alts(locale, "/start"), title: t("metaTitle") };
}

export default async function Page({ params }: PageProps<"/[locale]/start">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
<Board name="start-live" props={{ submit: submitStart }} />
  );
}
