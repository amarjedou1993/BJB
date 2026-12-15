import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/section";
import { WorkGrid } from "@/components/work-grid";
import type { Work } from "@/components/cards";
import { ClosingCta } from "@/components/closing-cta";

export async function generateMetadata({ params }: PageProps<"/[locale]/work">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.work" });
  return { title: t("k"), description: t("h") };
}

export default async function WorkPage({ params }: PageProps<"/[locale]/work">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.work");
  const h = await getTranslations("home");
  const c = await getTranslations("common");
  const n = await getTranslations("nav");
  return (
    <>
      <PageHero kicker={t("k")} title={t("h")} sub={t("sub")} />
      <section className="container-site py-12 md:py-16">
        <WorkGrid items={t.raw("items") as Work[]} filters={t.raw("filters") as string[]} label={t("k")} />
      </section>
      <ClosingCta title={h("endH")} sub={h("endSub")} cta={n("cta")} wa={c("whatsapp")} />
    </>
  );
}
