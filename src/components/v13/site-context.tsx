"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { PublicSite } from "@/lib/site-content";

const SiteContext = createContext<PublicSite | null>(null);

/** Gives the public boards the studio's content: showcases, logos, figures and reviews. */
export function SiteProvider({ site, children }: { site: PublicSite | null; children: ReactNode }) {
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
