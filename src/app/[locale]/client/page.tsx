import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";

export async function generateMetadata({ params }: PageProps<"/[locale]/client">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.client" });
  return { title: t("k"), robots: { index: false } };
}

export default async function ClientPage({ params }: PageProps<"/[locale]/client">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.client");
  return (
    <section className="mx-2 mt-2 rounded-[1.75rem] bg-night text-white">
      <div className="container-site flex max-w-3xl flex-col gap-6 py-20 md:py-28">
        <span className="text-sm font-bold tracking-[.08em] text-red-soft uppercase">{t("k")}</span>
        <h1 className="font-display text-4xl leading-[1.04] md:text-6xl">{t("h")}</h1>
        <p className="text-lg text-white/80">{t("sub")}</p>
        <ul className="flex flex-col gap-3">
          {(t.raw("points") as string[]).map((p) => (
            <li key={p} className="flex items-center gap-3 text-lg"><Check aria-hidden className="size-5 text-red-bright" />{p}</li>
          ))}
        </ul>
        <p role="note" className="rounded-2xl bg-white/10 p-4 text-[15px] text-white/90">{t("soon")}</p>
        <Link href="/contact" className={buttonVariants({ variant: "light", size: "lg", className: "self-start" })}>{t("contact")}</Link>
      </div>
    </section>
  );
}
