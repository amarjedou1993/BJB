import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CheckCircle2 } from "lucide-react";
import { PageHero, SectionHead, Faq } from "@/components/section";
import { ClosingCta } from "@/components/closing-cta";

export async function generateMetadata({ params }: PageProps<"/[locale]/how-we-work">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.how" });
  return { title: t("k"), description: t("sub") };
}

export default async function HowPage({ params }: PageProps<"/[locale]/how-we-work">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.how");
  const h = await getTranslations("home");
  const c = await getTranslations("common");
  const n = await getTranslations("nav");
  const steps = h.raw("steps") as [string, string, string][];
  return (
    <>
      <PageHero kicker={t("k")} title={t("h")} sub={t("sub")} />
      <section className="container-site py-12 md:py-16">
        <ol className="flex flex-col gap-4">
          {steps.map(([title, time, d], i) => (
            <li key={title} className="grid items-start gap-4 rounded-[1.75rem] bg-white p-6 md:grid-cols-[auto_1fr_auto] md:p-8">
              <span className="font-display grid size-14 place-items-center rounded-full bg-navy text-2xl text-white">{i + 1}</span>
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-3xl">{title}</h2>
                <p className="text-lg leading-relaxed text-muted">{d}</p>
              </div>
              <span className="self-start rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red">{time}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className="container-site grid gap-4 pb-16 md:grid-cols-2">
        {(t.raw("promises") as [string, string][]).map(([title, d]) => (
          <div key={title} className="flex gap-4 rounded-3xl bg-white p-6">
            <CheckCircle2 aria-hidden className="mt-1 size-6 shrink-0 text-success" />
            <div><b className="text-lg">{title}</b><p className="mt-1 text-[15px] text-muted">{d}</p></div>
          </div>
        ))}
      </section>
      <section className="container-site grid gap-8 pb-16 md:grid-cols-[1fr_1.6fr] md:pb-24">
        <SectionHead title={h("faqH")} />
        <Faq items={h.raw("faqs") as [string, string][]} />
      </section>
      <ClosingCta title={h("endH")} sub={h("endSub")} cta={n("cta")} wa={c("whatsapp")} />
    </>
  );
}
