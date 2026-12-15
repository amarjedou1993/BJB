"use client";
import * as React from "react";
import { Link } from "@/i18n/navigation";
import { LogoMark as Mark } from "@/components/logo";

/** Stand-in for the design canvas base class: a plain React class component. */
export class DCLogic<P = Record<string, unknown>, S = Record<string, unknown>> extends React.Component<P, S> {}

const ROUTES: Record<string, string> = {
  Main: "/", WorkIndex: "/work", Services: "/services", AI: "/ai", HowWeWork: "/how-we-work",
  About: "/about", Packages: "/packages", Privacy: "/privacy", Terms: "/terms",
  SignIn: "/sign-in", SignInTeam: "/sign-in/team", StartProject: "/start", StartReview: "/start",
  CaseStudy: "/work/fleetline", Contact: "/contact", ClientSpace: "/client-space", Client: "/client",
  Admin: "/admin", NotFound: "/404",
};

/** Maps a board link (Services.dc.html#x) to a site route (/services#x). */
export function H(href: unknown): string {
  if (typeof href !== "string") return "#";
  const m = href.match(/^([A-Za-z]+)\.dc\.html(#.*)?$/);
  if (!m) return href;
  const base = ROUTES[m[1]] ?? "/";
  return base + (m[2] ?? "");
}

type LProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string };

/** Links inside the site use the locale-aware Link; anchors and outside links stay plain. */
export function L({ href = "#", ...rest }: LProps) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return <Link href={href} {...rest} />;
  }
  return <a href={href} {...rest} />;
}

export function LogoMark({ tone = "color", size = 30 }: { tone?: "color" | "onDark"; size?: number }) {
  return <Mark tone={tone} title="" className="" style={{ height: size, width: "auto", display: "block" }} />;
}

export const idT = (x: unknown) => x;
