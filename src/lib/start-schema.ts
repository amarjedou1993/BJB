import { z } from "zod";

/** What the "Start a project" form sends. Shared by the browser form and the server action. */
export const startSchema = z.object({
  idea: z.string().trim().min(10).max(4000),
  kinds: z.array(z.number().int().min(0).max(7)).max(8),
  business: z.string().trim().min(2).max(200),
  field: z.number().int().min(0).max(6),
  langs: z.array(z.number().int().min(0).max(3)).min(1),
  when: z.number().int().min(0).max(3),
  name: z.string().trim().min(2).max(120),
  // Mauritanian numbers have 8 digits after +222.
  phone: z.string().regex(/^\d{8}$/),
  email: z.union([z.literal(""), z.email()]),
  replyIn: z.enum(["ar", "fr", "en"]),
  reach: z.number().int().min(0).max(2),
  consent: z.literal(true),
  locale: z.enum(["ar", "fr", "en"]),
});

export type StartInput = z.infer<typeof startSchema>;
