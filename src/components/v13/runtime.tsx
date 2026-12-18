"use client";
import { LogoMark as Mark } from "@/components/logo";
import * as React from "react";
import { Link } from "@/i18n/navigation";

/** Stand-in for the design canvas base class: a plain React class component. */
export class DCLogic<P = Record<string, unknown>, S = Record<string, unknown>> extends React.Component<P, S> {}

const ROUTES: Record<string, string> = {
  Main: "/", WorkIndex: "/work", Services: "/services", AI: "/ai", HowWeWork: "/how-we-work",
  About: "/about", Packages: "/packages", Privacy: "/privacy", Careers: "/careers", Terms: "/terms",
  SignIn: "/sign-in", SignInTeam: "/sign-in/team", StartProject: "/start", StartReview: "/start",
  CaseStudy: "/work/fleetline", Contact: "/contact", ClientSpace: "/client-space", Client: "/client",
  Admin: "/admin", NotFound: "/404",
};

/**
 * Maps a board link (Services.dc.html#x) to a site route (/services#x). `idp` is the id prefix of a
 * board compiled with one (the phone boards), so a bound "#docs" reaches its "#m-docs".
 */
export function H(href: unknown, idp = ""): string {
  if (typeof href !== "string") return "#";
  if (idp && href.length > 1 && href.startsWith("#")) return "#" + idp + href.slice(1);
  const m = href.match(/^([A-Za-z]+)\.dc\.html(#.*)?$/);
  if (!m) return href;
  const base = ROUTES[m[1]] ?? "/";
  return base + (m[2] ?? "");
}

type LProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string };

/** Links inside the site use the locale-aware Link; anchors and outside links stay plain. */
export function L({ href = "#", ...rest }: LProps) {
  // a path that already names its language (/fr/work) goes as is: Link would add the language again
  if (/^\/(fr|ar|en)(?=[/?#]|$)/.test(href)) return <a href={href} {...rest} />;
  if (href.startsWith("/") && !href.startsWith("//")) {
    return <Link href={href} {...rest} />;
  }
  return <a href={href} {...rest} />;
}

/**
 * The BJB logo is the name itself, drawn as SVG. `cap` replaces a "BJB" the board wrote in text
 * (its font size in px); `named` means the board already writes a longer name such as
 * "BJB SUARL", so nothing extra is drawn; otherwise the wordmark takes the old mark's place.
 */
export function LogoMark({
  tone = "color",
  size = 30,
  cap,
  named = false,
}: {
  tone?: "color" | "onDark";
  size?: number;
  cap?: number;
  named?: boolean;
}) {
  if (named) return null;
  const h = cap ? Math.round(cap * 0.72) : Math.round(size * 0.45);
  return <Mark tone={tone} title={cap ? "BJB" : ""} className="" style={{ height: h, width: "auto", display: "block" }} />;
}

export const idT = (x: unknown) => x;
