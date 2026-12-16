import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { AdminLive } from "@/components/admin-live";
import { AdminSkeleton } from "@/components/admin-states";
import { AuthGate } from "@/components/auth-gate";
import { getViewer } from "@/lib/access";
import { loadAdminSpace } from "@/lib/admin-space";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

async function AdminData() {
  const viewer = await getViewer();
  if (!viewer) return null;
  return <AdminLive data={await loadAdminSpace(viewer)} />;
}

export default async function Page({ params }: PageProps<"/[locale]/admin">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense fallback={<AdminSkeleton locale={locale} />}>
      <AuthGate locale={locale} roles={["team", "admin"]} signIn="/sign-in/team">
        <AdminData />
      </AuthGate>
    </Suspense>
  );
}
