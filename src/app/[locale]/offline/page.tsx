import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ErrorPage } from "@/components/error-page";

export const metadata: Metadata = { title: "Offline", robots: { index: false } };

/** Kept by the service worker (public/sw.js) and shown when a page cannot load without a connection. */
export default async function Offline({ params }: PageProps<"/[locale]/offline">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ErrorPage code="offline" locale={locale} />;
}
