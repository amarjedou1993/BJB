/** Real product screens of a showcase (Showcase.shots), shown in a browser or phone frame on the site. */
export type Shot = { key: string; kind: "web" | "phone"; mime: string; w: number; h: number };

export const SHOT_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const SHOT_MAX = 10 * 1024 * 1024;
export const MAX_SHOTS = 8;

/** The shots stored on a showcase, whatever the JSON holds. */
export function shotsOf(json: unknown): Shot[] {
  if (!Array.isArray(json)) return [];
  return json.flatMap((x) => {
    if (!x || typeof x !== "object") return [];
    const o = x as Record<string, unknown>;
    if (typeof o.key !== "string" || typeof o.mime !== "string") return [];
    return [{ key: o.key, kind: o.kind === "phone" ? "phone" : "web", mime: o.mime, w: Number(o.w) || 0, h: Number(o.h) || 0 } as Shot];
  });
}
