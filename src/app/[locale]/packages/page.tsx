import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/section";
import { PackageCard, type Pack } from "@/components/cards";
import { ClosingCta } from "@/components/closing-cta";

export async function generateMetadata({ params }: PageProps<"/[locale]/packages">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "packages" });
  return { title: t("h"), description: t("sub") };
}

export default async function PackagesPage({ params }: PageProps<"/[locale]/packages">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("packages");
  const h = await getTranslations("home");
  const c = await getTranslations("common");
  const n = await getTranslations("nav");
  return (
    <>
      <PageHero kicker={h("pkK")} title={t("h")} sub={t("sub")} />
      <section className="container-site grid gap-4 py-12 md:grid-cols-2 md:py-16 lg:grid-cols-4">
        {(t.raw("list") as Pack[]).map((p) => (
          <PackageCard key={p.t} p={p} cta={h("pkStart")} labels={{ time: c("timeline"), team: c("team"), get: c("get") }} />
        ))}
      </section>
      <ClosingCta title={h("endH")} sub={h("endSub")} cta={n("cta")} wa={c("whatsapp")} />
    </>
  );
}
