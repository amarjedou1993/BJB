import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Palette, Code2, Sparkles, LifeBuoy, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PageHero, SectionHead } from "@/components/section";
import { PackageCard, type Pack } from "@/components/cards";
import { buttonVariants } from "@/components/ui/button";
import { ClosingCta } from "@/components/closing-cta";

const ICONS = [Palette, Code2, Sparkles, LifeBuoy];

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.services" });
  return { title: t("k"), description: t("h") };
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.services");
  const h = await getTranslations("home");
  const c = await getTranslations("common");
  const n = await getTranslations("nav");
  const pk = await getTranslations("packages");
  const services = h.raw("services") as { t: string; d: string; tags: string[] }[];
  return (
    <>
      <PageHero kicker={t("k")} title={t("h")} sub={t("sub")} />
      <section className="container-site grid gap-4 py-12 md:grid-cols-2 md:py-16">
        {services.map((s, i) => {
          const Icon = ICONS[i];
          return (
            <article key={s.t} className="flex flex-col gap-5 rounded-[1.75rem] bg-white p-8">
              <span className="grid size-14 place-items-center rounded-2xl bg-navy text-white"><Icon aria-hidden className="size-7" /></span>
              <h2 className="font-display text-3xl">{s.t}</h2>
              <p className="text-lg leading-relaxed text-muted">{s.d}</p>
              <ul className="grid grid-cols-2 gap-2">
                {s.tags.map((tag) => (
                  <li key={tag} className="flex items-center gap-2 text-[15px]"><Check aria-hidden className="size-4 text-success" />{tag}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>
      <section className="container-site flex flex-col gap-8 pb-16 md:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead kicker={h("pkK")} title={h("pkH")} sub={h("pkSub")} />
          <Link href="/packages" className={buttonVariants({ variant: "outline" })}>{h("pkAll")}</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {(pk.raw("list") as Pack[]).slice(0, 4).map((p) => (
            <PackageCard key={p.t} p={p} cta={h("pkStart")} labels={{ time: c("timeline"), team: c("team"), get: c("get") }} />
          ))}
        </div>
      </section>
      <ClosingCta title={h("endH")} sub={h("endSub")} cta={n("cta")} wa={c("whatsapp")} />
    </>
  );
}
