"use client";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useBoard } from "./use-board";

type Props = Record<string, unknown>;
const d = (f: () => Promise<{ default: ComponentType<Props> }>) => dynamic(f);

const BOARDS = {
  main: d(() => import("./gen/main")),
  "mobile-home": d(() => import("./gen/mobile-home")),
  "work-index": d(() => import("./gen/work-index")),
  "case-study": d(() => import("./gen/case-study")),
  "mobile-case": d(() => import("./gen/mobile-case")),
  services: d(() => import("./gen/services")),
  packages: d(() => import("./gen/packages")),
  "how-we-work": d(() => import("./gen/how-we-work")),
  about: d(() => import("./gen/about")),
  contact: d(() => import("./gen/contact-live")),
  careers: d(() => import("./gen/careers-live")),
  privacy: d(() => import("./gen/privacy")),
  terms: d(() => import("./gen/terms")),
  "client-space": d(() => import("./gen/client-space")),
  "not-found": d(() => import("./gen/not-found")),
  ai: d(() => import("./gen/ai")),
  "mobile-ai": d(() => import("./gen/mobile-ai")),
  "start-project": d(() => import("./gen/start-project")),
  "start-live": d(() => import("./gen/start-live")),
  "sign-in": d(() => import("./gen/sign-in")),
  "sign-in-live": d(() => import("./gen/sign-in-live")),
  client: d(() => import("./gen/client")),
  "client-live": d(() => import("./gen/client-live")),
  "mobile-client-live": d(() => import("./gen/mobile-client-live")),
  "mobile-client": d(() => import("./gen/mobile-client")),
  admin: d(() => import("./gen/admin")),
  "admin-live": d(() => import("./gen/admin-live")),
  "mobile-admin": d(() => import("./gen/mobile-admin")),
  "mobile-admin-live": d(() => import("./gen/mobile-admin-live")),
  "admin-states": d(() => import("./gen/admin-states")),
} satisfies Record<string, ComponentType<Props>>;

export type BoardName = keyof typeof BOARDS;

const SWITCH = `.v13-desk{display:block}.v13-mob{display:none}@media (max-width:640px){.v13-desk{display:none}.v13-mob{display:block}}`;

/** Renders a v13 board, and its phone board below 640px when there is one. */
export function Board({
  name,
  mobile,
  props,
  mobileProps,
}: {
  name: BoardName;
  mobile?: BoardName;
  props?: Props;
  mobileProps?: Props;
}) {
  const b = useBoard(name);
  const bm = useBoard(mobile ?? name);
  const Desk = BOARDS[name];
  if (!mobile) return <Desk {...b} {...props} />;
  const Mob = BOARDS[mobile];
  return (
    <>
      <style>{SWITCH}</style>
      <div className="v13-desk"><Desk {...b} {...props} /></div>
      <div className="v13-mob"><Mob {...bm} {...mobileProps} /></div>
    </>
  );
}
