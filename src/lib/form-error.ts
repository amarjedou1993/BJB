import type { z } from "zod";

/** What is wrong with a field: left empty, too short, too long, not in the expected format, out of range, or not one of the choices. */
export type Issue = "missing" | "short" | "long" | "format" | "range" | "pick";

/** A form the server refused, with the field at fault, so the page can say exactly what to fix. */
export type Bad = { ok: false; error: "invalid"; field?: string; issue?: Issue };

/** Turns a zod failure into the first field at fault and the kind of problem. */
/** `form` names the form (logo, story, …) so the page can word the message for it: "logo.name". */
export function bad(e: z.ZodError, raw?: unknown, form?: string): Bad {
  const i = e.issues[0];
  if (!i) return { ok: false, error: "invalid" };
  let input: unknown = raw;
  for (const k of i.path) input = input && typeof input === "object" ? (input as Record<PropertyKey, unknown>)[k as PropertyKey] : undefined;
  // the field name, without list positions: lines.0.amount -> lines.amount
  const path = i.path.filter((k) => typeof k === "string").join(".");
  const field = [form, path].filter(Boolean).join(".") || undefined;
  const x = { ...(i as { code: string; origin?: string; minimum?: number | bigint }), input };
  let issue: Issue = "format";
  if (x.code === "too_small") {
    const empty = typeof x.input === "string" ? x.input.trim() === "" : Array.isArray(x.input) ? x.input.length === 0 : false;
    issue = x.origin === "number" || x.origin === "int" ? "range" : empty || Number(x.minimum) <= 1 ? "missing" : "short";
  } else if (x.code === "too_big") issue = x.origin === "number" || x.origin === "int" ? "range" : "long";
  else if (x.code === "invalid_value") issue = "pick";
  else if (x.code === "invalid_type" && (x.input === undefined || x.input === null || x.input === "")) issue = "missing";
  return { ok: false, error: "invalid", field, issue };
}

/** The thing the form was about no longer exists (deleted in another tab, by a teammate, …). */
export const gone = { ok: false, error: "gone" } as const;
