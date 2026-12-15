import fr from "@/../messages/v13/fr.json";
import ar from "@/../messages/v13/ar.json";
import en from "@/../messages/v13/en.json";

const DICTS: Record<string, Record<string, string>> = { fr, ar, en };
const cache: Record<string, (x: unknown) => unknown> = {};

/** Translates the English text written in the v13 boards. Text the boards already
 *  translate themselves passes through unchanged. */
export function makeT(locale: string) {
  if (cache[locale]) return cache[locale];
  const dict = DICTS[locale];
  const t = (x: unknown) => {
    if (!dict || typeof x !== "string") return x;
    const core = x.trim();
    if (!core) return x;
    const hit = dict[core];
    if (hit === undefined) return x;
    const lead = x.slice(0, x.indexOf(core[0]));
    const trail = x.slice(x.lastIndexOf(core[core.length - 1]) + 1);
    return lead + hit + trail;
  };
  cache[locale] = t;
  return t;
}
