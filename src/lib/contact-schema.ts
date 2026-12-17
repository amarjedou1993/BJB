import { z } from "zod";

/** A Mauritanian phone number (8 digits, +222 optional) or an email address. */
export const PHONE_RE = /^(?:\+?222)?\d{8}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** What the contact page's "Send a short message" form sends. */
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  reach: z.string().trim().min(1).max(200).refine((v) => PHONE_RE.test(v.replace(/[\s.-]/g, "")) || EMAIL_RE.test(v)),
  replyIn: z.enum(["ar", "fr", "en"]),
  message: z.string().trim().min(10).max(2000),
});
