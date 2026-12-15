import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.contact" });
  return { title: t("k"), description: t("h") };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.contact");
  const ways = [
    { Icon: MessageCircle, k: t("wa"), v: t("waV"), d: t("waD") },
    { Icon: Phone, k: t("phone"), v: t("phoneV"), d: t("phoneD") },
    { Icon: Mail, k: t("email"), v: t("emailV"), d: t("emailD") },
    { Icon: MapPin, k: t("office"), v: t("officeV"), d: t("officeD") },
  ];
  return (
    <>
      <PageHero kicker={t("k")} title={t("h")} sub={t("sub")}>
        <Link href="/start" className={buttonVariants({ size: "lg", className: "self-start" })}>{t("form")}</Link>
      </PageHero>
      <section className="container-site grid gap-4 py-12 md:grid-cols-2 md:py-16">
        {ways.map(({ Icon, k, v, d }) => (
          <div key={k} className="flex items-start gap-4 rounded-[1.75rem] bg-white p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy text-white"><Icon aria-hidden className="size-6" /></span>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold text-subtle">{k}</span>
              <b className="text-xl" dir="auto">{v}</b>
              <span className="text-[15px] text-muted">{d}</span>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
