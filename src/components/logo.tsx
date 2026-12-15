import { useId, type CSSProperties } from "react";

import { cn } from "@/lib/cn";

type Tone = "color" | "onDark" | "navy" | "white";

const TONES: Record<Tone, { b: string; j: string }> = {
  color: { b: "#29275F", j: "#CA2228" },
  onDark: { b: "#FFFFFF", j: "#EF3B42" },
  navy: { b: "#29275F", j: "#29275F" },
  white: { b: "#FFFFFF", j: "#FFFFFF" },
};

const B_PATH = "M69 36H90a16 16 0 0 1 0 32H69M69 68H92a17 17 0 0 1 0 34H69V36";
const J_PATH = "M60 18V94a22 22 0 0 1-22 22h-3";

/** The BJB monogram: two mirrored Bs with the J between them. */
export function LogoMark({
  tone = "color",
  className,
  title = "BJB",
  style,
}: {
  tone?: Tone;
  className?: string;
  title?: string;
  style?: CSSProperties;
}) {
  const id = useId().replace(/:/g, "");
  const { b, j } = TONES[tone];
  return (
    <svg
      viewBox="0 0 120 124"
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={className === "" ? undefined : cn("h-10 w-auto shrink-0", className)}
      style={style}
    >
      <defs>
        <mask id={`${id}k`} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="124">
          <rect width="120" height="124" fill="#fff" />
          <path d={J_PATH} fill="none" stroke="#000" strokeWidth={19} />
        </mask>
      </defs>
      <g mask={`url(#${id}k)`} fill="none" stroke={b} strokeWidth={13} strokeLinejoin="round">
        <path d={B_PATH} />
        <path d={B_PATH} transform="matrix(-1 0 0 1 120 0)" />
      </g>
      <path d={J_PATH} fill="none" stroke={j} strokeWidth={13} />
    </svg>
  );
}
