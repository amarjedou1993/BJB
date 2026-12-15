import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero, SectionHead } from "@/components/section";
import { LogoMark } from "@/components/logo";
import { ClosingCta } from "@/components/closing-cta";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.about" });
  return { title: t("k"), description: t("sub") };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.about");
  const h = await getTranslations("home");
  const c = await getTranslations("common");
  const n = await getTranslations("nav");
  return (
    <>
      <PageHero kicker={t("k")} title={t("h")} sub={t("sub")} />
      <section className="container-site grid gap-4 py-12 md:grid-cols-[1.4fr_1fr] md:py-16">
        <div className="flex flex-col gap-4 rounded-[1.75rem] bg-white p-8">
          <h2 className="font-display text-3xl">{t("storyH")}</h2>
          <p className="text-lg leading-relaxed text-muted">{t("story")}</p>
        </div>
        <div className="grid place-items-center rounded-[1.75rem] bg-night p-10">
          <LogoMark tone="onDark" className="h-40" />
        </div>
      </section>
      <section className="container-site flex flex-col gap-8 pb-12">
        <SectionHead title={t("valuesH")} />
        <div className="grid gap-4 md:grid-cols-3">
          {(t.raw("values") as [string, string][]).map(([title, d]) => (
            <div key={title} className="flex flex-col gap-2 rounded-3xl bg-white p-6">
              <b className="font-display text-2xl">{title}</b>
              <p className="text-[15px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-site flex flex-col gap-6 pb-16 md:pb-24">
        <SectionHead title={t("teamH")} sub={t("teamNote")} />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4" aria-hidden>
          {Array.from({ length: 4 }).map((_, i) => (
            <li key={i} className="aspect-[4/5] rounded-3xl bg-navy-50" />
          ))}
        </ul>
      </section>
      <ClosingCta title={h("endH")} sub={h("endSub")} cta={n("cta")} wa={c("whatsapp")} />
    </>
  );
}
