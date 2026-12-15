import { cn } from "@/lib/cn";

export function SectionHead({
  kicker,
  title,
  sub,
  className,
  dark,
  as: H = "h2",
}: {
  kicker?: string;
  title: string;
  sub?: string;
  className?: string;
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("flex max-w-3xl flex-col gap-4", className)}>
      {kicker && (
        <span className={cn("text-sm font-bold tracking-[.08em] uppercase", dark ? "text-red-soft" : "text-red")}>
          {kicker}
        </span>
      )}
      <H
        className={cn(
          "font-display text-balance",
          H === "h1" ? "text-4xl leading-[1.04] md:text-6xl" : "text-3xl leading-[1.08] md:text-5xl",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </H>
      {sub && <p className={cn("text-lg leading-relaxed", dark ? "text-white/75" : "text-muted")}>{sub}</p>}
    </div>
  );
}

export function PageHero({ kicker, title, sub, children }: { kicker: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="mx-2 mt-2 rounded-[1.75rem] bg-white">
      <div className="container-site flex flex-col gap-8 py-16 md:py-24">
        <SectionHead as="h1" kicker={kicker} title={title} sub={sub} />
        {children}
      </div>
    </section>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="divide-y divide-line rounded-[1.75rem] bg-white">
      {items.map(([q, a]) => (
        <details key={q} className="group px-6 md:px-8">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-navy-50 text-navy transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="pb-6 text-[16px] leading-relaxed text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}
