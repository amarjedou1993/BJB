import { routing } from "@/i18n/routing";

/** Canonical and hreflang links for a public page: path without the locale, like "/work" or "" for home. */
export function alts(locale: string, path: string) {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
      "x-default": `/${routing.defaultLocale}${path}`,
    },
  };
}
