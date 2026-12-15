import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { AuthGate } from "@/components/auth-gate";
import { ClientLive } from "@/components/client-live";
import { getViewer } from "@/lib/access";
import { loadClientSpace } from "@/lib/client-space";

export const metadata: Metadata = { title: "Client space", robots: { index: false } };

type Lang = "en" | "fr" | "ar";

async function ClientData({ locale, searchParams }: { locale: string; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const viewer = await getViewer();
  if (!viewer) return null;
  const q = await searchParams;
  const p = typeof q.p === "string" ? q.p : undefined;
  const data = await loadClientSpace(viewer, (["en", "fr", "ar"].includes(locale) ? locale : "fr") as Lang, p);
  return <ClientLive data={data} />;
}

export default async function Page({ params, searchParams }: PageProps<"/[locale]/client">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#F4F4F7" }} />}>
      <AuthGate locale={locale} roles={["client", "team", "admin"]} signIn="/sign-in">
        <ClientData locale={locale} searchParams={searchParams} />
      </AuthGate>
    </Suspense>
  );
}
