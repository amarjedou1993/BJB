"use client";

import { useState } from "react";
import { WorkCard, type Work } from "@/components/cards";
import { cn } from "@/lib/cn";

export function WorkGrid({ items, filters, label }: { items: Work[]; filters: string[]; label: string }) {
  const [f, setF] = useState(0);
  const shown = f === 0 ? items : items.filter((w) => w.kind === filters[f]);
  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {filters.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={f === i}
            onClick={() => setF(i)}
            className={cn(
              "min-h-11 rounded-full border px-4 text-[14.5px] font-semibold",
              f === i ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-navy",
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {shown.map((w, i) => (
          <div id={w.slug} key={w.slug} className="scroll-mt-28">
            <WorkCard w={w} i={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
