import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alts } from "@/lib/seo";
import { routing, localeDir } from "@/i18n/routing";
import { preload } from "react-dom";
import "../fonts.css";
import "@fontsource/tajawal/arabic-400.css";
import "@fontsource/tajawal/arabic-500.css";
import "@fontsource/tajawal/arabic-700.css";
import "@fontsource/tajawal/arabic-800.css";
import "../globals.css";
import "@/components/ui/pick.css";
import { ServiceWorker } from "@/components/service-worker";
import { CookieConsent, StatsScript } from "@/components/cookie-consent";
import { SiteProvider } from "@/components/v13/site-context";
import { getPublicSite } from "@/lib/site-content";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: { default: t("title"), template: "%s | BJB" },
    description: t("description"),
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || process.env.BETTER_AUTH_URL || "http://localhost:3000"),
    alternates: alts(locale, ""),
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "nav" });
  const site = await getPublicSite();
  // The hero is text: fetch its faces with the page instead of after the CSS.
  const font = { as: "font", type: "font/woff2", crossOrigin: "anonymous" } as const;
  preload("/fonts/archivo-latin-standard-normal.woff2", font);
  preload("/fonts/instrument-sans-latin-wght-normal.woff2", font);

  return (
    <html lang={locale} dir={localeDir(locale)}>
      <body className="min-h-dvh">
        <NextIntlClientProvider>
          <SiteProvider site={site}>
          <a
            href="#main"
            className="sr-only z-50 rounded-full bg-navy px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {t("skip")}
          </a>
          <main id="main">{children}</main>
          <ServiceWorker />
          <CookieConsent locale={locale} />
          <StatsScript />
          </SiteProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
