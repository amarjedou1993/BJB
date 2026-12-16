"use client";

import { useLocale } from "next-intl";
import { AdminError } from "@/components/admin-states";

/** The studio failed to load: say so in the studio frame, with "Try again". */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  const locale = useLocale();
  const digest = error instanceof Error && "digest" in error ? String((error as Error & { digest?: string }).digest ?? "") : "";
  return <AdminError locale={locale} digest={digest || undefined} onRetry={retry} />;
}
