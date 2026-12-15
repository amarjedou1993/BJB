import { ArrowUpRight, Clock, Users, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export type Work = { slug: string; client: string; line: string; kind: string; k: string; kl: string };
export type Pack = { t: string; cat: string; w: string; team: string; get: string[] };

const ART = [
  "bg-[linear-gradient(160deg,#29275F,#15143A)] text-white",
  "bg-[linear-gradient(160deg,#CA2228,#8E151A)] text-white",
  "bg-[linear-gradient(160deg,#E9E9F3,#D6D6E8)] text-navy",
];

export function WorkCard({ w, i }: { w: Work; i: number }) {
  return (
    <Link
      href={`/work#${w.slug}`}
      className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white transition-shadow hover:shadow-[0_24px_60px_-30px_rgba(20,19,46,.35)]"
    >
      <div className={cn("relative flex h-64 flex-col justify-between p-6", ART[i % ART.length])}>
        <span className="self-start rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">{w.kind}</span>
        <div className="flex items-end gap-3">
          <span className="font-display text-6xl leading-none">{w.k}</span>
          <span className="pb-1 text-sm opacity-85">{w.kl}</span>
        </div>
      </div>
      <div className="flex items-start gap-3 p-6">
        <div className="flex flex-1 flex-col gap-1">
          <h3 className="text-lg font-bold">{w.client}</h3>
          <p className="text-[15px] leading-relaxed text-muted">{w.line}</p>
        </div>
        <ArrowUpRight aria-hidden className="mt-1 size-5 text-navy transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
      </div>
    </Link>
  );
}

export function PackageCard({ p, labels, cta }: { p: Pack; labels: { time: string; team: string; get: string }; cta: string }) {
  return (
    <article className="flex flex-col gap-5 rounded-[1.75rem] bg-white p-6">
      <span className="self-start rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy">{p.cat}</span>
      <h3 className="font-display text-2xl leading-tight">{p.t}</h3>
      <dl className="flex gap-6 text-sm">
        <div className="flex items-center gap-2">
          <Clock aria-hidden className="size-4 text-subtle" />
          <dt className="sr-only">{labels.time}</dt>
          <dd className="font-semibold">{p.w}</dd>
        </div>
        <div className="flex items-center gap-2">
          <Users aria-hidden className="size-4 text-subtle" />
          <dt className="sr-only">{labels.team}</dt>
          <dd className="font-semibold">{p.team}</dd>
        </div>
      </dl>
      <div className="flex flex-col gap-2">
        <h4 className="text-sm font-semibold text-subtle">{labels.get}</h4>
        <ul className="flex flex-col gap-2">
          {p.get.map((g) => (
            <li key={g} className="flex items-center gap-2 text-[15px]">
              <Check aria-hidden className="size-4 text-success" />
              {g}
            </li>
          ))}
        </ul>
      </div>
      <Link href="/start" className="mt-auto inline-flex min-h-11 items-center font-semibold text-red hover:underline">
        {cta}
      </Link>
    </article>
  );
}
