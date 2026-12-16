"use client";

import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/reem-kufi";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "./globals.css";
import { ErrorPage } from "@/components/error-page";

/** When even the page frame fails: the same 500 page, with its own document. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  const digest = error instanceof Error && "digest" in error ? String((error as Error & { digest?: string }).digest ?? "") : "";
  return (
    <html lang="fr">
      <body>
        <title>500 | BJB</title>
        <ErrorPage code="500" digest={digest || undefined} onRetry={retry} />
      </body>
    </html>
  );
}
