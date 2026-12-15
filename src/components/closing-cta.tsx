import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";

export function ClosingCta({ title, sub, cta, wa }: { title: string; sub: string; cta: string; wa: string }) {
  return (
    <section className="mx-2 overflow-hidden rounded-[1.75rem] bg-red text-white">
      <div className="container-site flex flex-col items-start gap-6 py-16 md:py-24">
        <h2 className="font-display max-w-3xl text-4xl leading-[1.05] text-balance md:text-6xl">{title}</h2>
        <p className="max-w-2xl text-lg text-white/90">{sub}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/start" className={buttonVariants({ variant: "light", size: "lg" })}>{cta}</Link>
          <Link href="/contact" className={buttonVariants({ variant: "ghostDark", size: "lg" })}>{wa}</Link>
        </div>
      </div>
    </section>
  );
}
