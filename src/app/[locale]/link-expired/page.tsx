import type { Metadata } from "next";
import { unauthorized } from "next/navigation";

export const metadata: Metadata = { title: "401", robots: { index: false } };

/** Where an expired or used sign-in link lands (see the magic link's errorCallbackURL). */
export default function LinkExpired() {
  unauthorized();
}
