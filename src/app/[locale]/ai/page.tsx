import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Bot, FileText, TrendingUp, Zap, ShieldCheck, UserCheck, ListChecks } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SectionHead } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { ClosingCta } from "@/components/closing-cta";

const ICONS = [Bot, FileText, TrendingUp, Zap];
const TRUST = [ShieldCheck, UserCheck, ListChecks];

export async function generateMetadata({ params }: PageProps<"/[locale]/ai">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.ai" });
  return { title: t("k"), description: t("sub") };
}

export default async function AiPage({ params }: PageProps<"/[locale]/ai">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.ai");
  const h = await getTranslations("home");
  const c = await getTranslations("common");
  const n = await getTranslations("nav");
  return (
    <>
      <section className="mx-2 mt-2 overflow-hidden rounded-[1.75rem] bg-night text-white">
        <div className="container-site flex flex-col items-center gap-6 py-20 text-center md:py-28">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white/90">{t("k")}</span>
          <h1 className="font-display max-w-4xl text-4xl leading-[1.02] text-balance md:text-7xl">{t("h")}</h1>
          <p className="text-xl font-semibold text-red-soft md:text-2xl">{t("h2")}</p>
          <p className="max-w-2xl text-lg text-white/75">{t("sub")}</p>
          <Link href="/start" className={buttonVariants({ size: "lg" })}>{t("cta")}</Link>
        </div>
      </section>
      <section className="container-site grid gap-4 py-12 md:grid-cols-2 md:py-16">
        {(t.raw("tools") as [string, string][]).map(([title, d], i) => {
          const Icon = ICONS[i];
          return (
            <article key={title} className="flex flex-col gap-4 rounded-[1.75rem] bg-white p-8">
              <span className="grid size-14 place-items-center rounded-2xl bg-red text-white"><Icon aria-hidden className="size-7" /></span>
              <h2 className="font-display text-3xl">{title}</h2>
              <p className="text-lg leading-relaxed text-muted">{d}</p>
            </article>
          );
        })}
      </section>
      <section className="mx-2 rounded-[1.75rem] bg-white py-16">
        <div className="container-site flex flex-col gap-8">
          <SectionHead title={t("trustH")} />
          <div className="grid gap-4 md:grid-cols-3">
            {(t.raw("trust") as [string, string][]).map(([title, d], i) => {
              const Icon = TRUST[i];
              return (
                <div key={title} className="flex flex-col gap-3 rounded-3xl bg-cloud p-6">
                  <Icon aria-hidden className="size-7 text-navy" />
                  <b className="text-lg">{title}</b>
                  <p className="text-[15px] text-muted">{d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <div className="h-2" />
      <ClosingCta title={h("endH")} sub={h("endSub")} cta={n("cta")} wa={c("whatsapp")} />
    </>
  );
}
