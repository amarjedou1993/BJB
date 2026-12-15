"use client";
import { useCallback } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { makeT } from "./i18n";
import { authClient } from "@/lib/auth-client";

const ORDER = ["en", "fr", "ar"] as const;

type Vals = Record<string, unknown> & { langs?: Array<Record<string, unknown>> };

/** Props every board gets: the site locale, the text dictionary, and a patch that turns the
 *  board's language buttons into real locale switches. */
export function useBoard() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const patch = useCallback(
    (v: Vals) => {
      if (Array.isArray(v.langs) && v.langs.length === 3) {
        v.langs = v.langs.map((l, i) => ({
          ...l,
          pick: () => router.replace(pathname, { locale: ORDER[i], scroll: false }),
        }));
      }
      return v;
    },
    [router, pathname],
  );
  return { lang: locale, patch, T: makeT(locale), authClient };
}
