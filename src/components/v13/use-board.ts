"use client";
import { useCallback } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { makeT } from "./i18n";
import { authClient } from "@/lib/auth-client";
import { useSite } from "./site-context";
import { patchPublic } from "./site-patch";

const ORDER = ["en", "fr", "ar"] as const;

type Vals = Record<string, unknown> & { langs?: Array<Record<string, unknown>> };

/** Props every board gets: the site locale, the text dictionary, and a patch that turns the
 *  board's language buttons into real locale switches and, on public boards, puts in the
 *  studio's content from the database. */
export function useBoard(name = "") {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const site = useSite();
  const patch = useCallback(
    (v: Vals, self?: { state?: Record<string, unknown>; setState?: (o: Record<string, unknown>) => void }) => {
      if (Array.isArray(v.langs) && v.langs.length === 3) {
        v.langs = v.langs.map((l, i) => ({
          ...l,
          pick: () => router.replace(pathname, { locale: ORDER[i], scroll: false }),
        }));
      }
      // a board whose language buttons were drawn fixed (the case study) gets them here
      if (!v.langs) {
        v.langs = ORDER.map((k, i) => ({
          t: ["EN", "FR", "ع"][i], on: locale === k, cls: locale === k ? "on" : "",
          pick: () => router.replace(pathname, { locale: k, scroll: false }),
        }));
      }
      return patchPublic(name, v, self, site, locale);
    },
    [router, pathname, name, site, locale],
  );
  return { lang: locale, patch, T: makeT(locale), authClient };
}
