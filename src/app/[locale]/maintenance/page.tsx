import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ErrorPage } from "@/components/error-page";

export const metadata: Metadata = { title: "503", robots: { index: false } };

/** Shown for every page while MAINTENANCE_MODE=1 (see src/proxy.ts), with a 503 status. */
export default async function Maintenance({ params }: PageProps<"/[locale]/maintenance">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ErrorPage code="503" locale={locale} />;
}
