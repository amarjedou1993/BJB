import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { Board } from "@/components/v13/boards";
import { AuthGate } from "@/components/auth-gate";

export const metadata: Metadata = { title: "Admin states" };

export default async function Page({ params }: PageProps<"/[locale]/admin/states">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#F4F4F7" }} />}>
      <AuthGate locale={locale} roles={["team", "admin"]} signIn="/sign-in/team">
        <Board name="admin-states" />
      </AuthGate>
    </Suspense>
  );
}
