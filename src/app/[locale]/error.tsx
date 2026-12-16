"use client";

import { useLocale } from "next-intl";
import { ErrorPage } from "@/components/error-page";

/** Something failed while showing a page: the 500 page, with a retry and the error reference. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  const locale = useLocale();
  const digest = error instanceof Error && "digest" in error ? String((error as Error & { digest?: string }).digest ?? "") : "";
  return <ErrorPage code="500" locale={locale} digest={digest || undefined} onRetry={retry} />;
}
