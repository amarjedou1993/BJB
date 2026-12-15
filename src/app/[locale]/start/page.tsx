import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { StartForm } from "@/components/start-form";

export async function generateMetadata({ params }: PageProps<"/[locale]/start">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "start" });
  return { title: t("metaTitle") };
}

export default async function StartPage({ params }: PageProps<"/[locale]/start">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <section className="container-site py-6 md:py-10">
      <StartForm />
    </section>
  );
}
