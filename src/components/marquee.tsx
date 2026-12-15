"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

/** A moving row with a visible pause button (WCAG 2.2.2). Stops for reduced motion too. */
export function Marquee({
  items,
  pauseLabel,
  playLabel,
  rtl,
}: {
  items: string[];
  pauseLabel: string;
  playLabel: string;
  rtl?: boolean;
}) {
  const [paused, setPaused] = useState(false);
  const row = [...items, ...items];
  return (
    <div className="relative flex items-center gap-3">
      <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul
          className={cn("flex w-max gap-4", paused && "paused")}
          style={{ animation: `${rtl ? "marquee-rtl" : "marquee"} 40s linear infinite` }}
        >
          {row.map((name, i) => (
            <li
              key={i}
              aria-hidden={i >= items.length}
              className="font-display grid h-16 min-w-44 place-items-center rounded-2xl bg-white px-6 text-lg text-navy/80"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? playLabel : pauseLabel}
        className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-navy shadow-sm"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  );
}
