import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

/**
 * BJB AI for the studio: translates short site texts (showcase titles, home page figures)
 * between English, French and Arabic. It needs ANTHROPIC_API_KEY in .env.local; without it the
 * studio says so and the team types the translations itself.
 */
export const hasAi = () => !!process.env.ANTHROPIC_API_KEY?.trim();

export type Tr = { en: string; fr: string; ar: string };
const LANGS = { en: "English", fr: "French", ar: "Arabic (Modern Standard, as used in Mauritania)" } as const;

const Out = z.object({ items: z.array(z.object({ en: z.string(), fr: z.string(), ar: z.string() })) });

/**
 * Fills the empty languages of each item from the ones that are filled. Filled texts are kept
 * as they are. Returns null when there is no key or the model declines.
 */
export async function fillTranslations(items: Tr[], context: string): Promise<Tr[] | null> {
  if (!hasAi()) return null;
  const todo = items.map((t, i) => ({ i, t })).filter(({ t }) => (["en", "fr", "ar"] as const).some((l) => !t[l].trim()) && (["en", "fr", "ar"] as const).some((l) => t[l].trim()));
  if (!todo.length) return items;
  const client = new Anthropic();
  const res = await client.beta.messages.parse({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    output_config: { effort: "low", format: betaZodOutputFormat(Out) },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system:
      `You translate short texts for the website of BJB, a software studio in Nouakchott, Mauritania. ${context} ` +
      `Keep the meaning, the tone (plain, confident, no marketing fluff) and roughly the length. Keep names of companies and products as they are. ` +
      `Return every item with all three languages: ${Object.entries(LANGS).map(([k, v]) => `${k} = ${v}`).join(", ")}. Never change a text that is already filled in.`,
    messages: [{ role: "user", content: JSON.stringify({ items: todo.map(({ t }) => t) }) }],
  });
  if (res.stop_reason === "refusal" || !res.parsed_output) return null;
  const got = res.parsed_output.items;
  const out = items.map((t) => ({ ...t }));
  todo.forEach(({ i, t }, n) => {
    const g = got[n];
    if (!g) return;
    for (const l of ["en", "fr", "ar"] as const) if (!t[l].trim() && g[l].trim()) out[i][l] = g[l].trim();
  });
  return out;
}
