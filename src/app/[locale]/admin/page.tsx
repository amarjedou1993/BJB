import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";
import { AuthGate } from "@/components/auth-gate";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function Page({ params }: PageProps<"/[locale]/admin">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#F4F4F7" }} />}>
      <AuthGate locale={locale} roles={["team", "admin"]} signIn="/sign-in/team">
        <Board name="admin" mobile="mobile-admin" />
      </AuthGate>
    </Suspense>
  );
}
