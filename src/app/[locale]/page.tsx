import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Bot, FileText, TrendingUp, Zap, Palette, Code2, Sparkles, LifeBuoy, Quote } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Marquee } from "@/components/marquee";
import { SectionHead, Faq } from "@/components/section";
import { WorkCard, PackageCard, type Work, type Pack } from "@/components/cards";
import { LogoMark } from "@/components/logo";
import { cn } from "@/lib/cn";
import { ClosingCta } from "@/components/closing-cta";

const SVC_ICONS = [Palette, Code2, Sparkles, LifeBuoy];
const AI_ICONS = [Bot, FileText, TrendingUp, Zap];

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const c = await getTranslations("common");
  const n = await getTranslations("nav");
  const pk = await getTranslations("packages");

  const works = t.raw("works") as Work[];
  const services = t.raw("services") as { t: string; d: string; tags: string[] }[];
  const ais = t.raw("ais") as [string, string][];
  const packs = (pk.raw("list") as Pack[]).slice(0, 4);
  const steps = t.raw("steps") as [string, string, string][];
  const stories = t.raw("stories") as { n: string; r: string; q: string }[];
  const stats = t.raw("stats") as [string, string][];
  const card = t.raw("heroCard") as Record<string, string>;

  return (
    <>
      {/* Hero */}
      <section className="mx-2 mt-2 overflow-hidden rounded-[1.75rem] bg-white">
        <div className="container-site grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-7">
            <Link href="/ai" className="inline-flex items-center gap-2 self-start rounded-full bg-navy-50 py-1 ps-1 pe-4 text-sm font-semibold text-navy">
              <span className="rounded-full bg-red px-2.5 py-1 text-xs text-white">{t("badgeNew")}</span>
              {t("badge")}
              <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
            </Link>
            <h1 className="font-display text-[2.6rem] leading-[1.02] text-balance md:text-7xl">{t("h1")}</h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">{t("sub")}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/start" className={buttonVariants({ size: "lg" })}>{n("cta")}</Link>
              <Link href="/work" className={buttonVariants({ variant: "outline", size: "lg" })}>{t("work")}</Link>
            </div>
          </div>

          <figure aria-label={card.label} className="relative">
            <div className="absolute -inset-6 -z-0 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(202,34,40,.14),transparent)]" aria-hidden />
            <div className="relative flex flex-col gap-4 rounded-[1.75rem] bg-night p-5 text-white shadow-[0_40px_80px_-40px_rgba(20,19,46,.6)] md:p-6">
              <div className="flex items-center gap-3">
                <LogoMark tone="onDark" className="h-7" title="" />
                <b className="flex-1">{card.title}</b>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Live</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[.06] p-4">
                  <p className="text-sm text-white/70">{card.today}</p>
                  <p className="font-display text-4xl">{card.todayV}</p>
                  <p className="text-sm text-[#7BE0B5]">{card.todayD}</p>
                </div>
                <div className="rounded-2xl bg-white/[.06] p-4">
                  <p className="text-sm text-white/70">{card.onTime}</p>
                  <p className="font-display text-4xl">{card.onTimeV}</p>
                  <div className="mt-2 h-2 rounded-full bg-white/10"><div className="h-2 w-[96%] rounded-full bg-red-bright" /></div>
                </div>
              </div>
              <div className="flex h-28 items-end gap-2 rounded-2xl bg-white/[.06] p-4" aria-hidden>
                {[40, 55, 35, 70, 60, 85, 75, 95, 80, 100].map((h, i) => (
                  <span key={i} className={cn("flex-1 rounded-md", i === 9 ? "bg-red-bright" : "bg-white/25")} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white p-4 text-ink">
                <span className="flex-1 text-sm font-semibold">{card.alert}</span>
                <span className={buttonVariants({ size: "sm", variant: "navy" })}>{card.reassign}</span>
              </div>
            </div>
            <figcaption className="mt-3 text-center text-xs text-subtle">{c("sample")}</figcaption>
          </figure>
        </div>
      </section>

      {/* Trusted */}
      <section className="container-site flex flex-col gap-8 py-16">
        <SectionHead kicker={t("trustedK")} title={t("trustedH")} />
        <Marquee items={t.raw("logos") as string[]} pauseLabel={c("pause")} playLabel={c("play")} rtl={locale === "ar"} />
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map(([v, l]) => (
            <div key={l} className="rounded-3xl bg-white p-6">
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-4xl text-navy md:text-5xl">{v}</dd>
              <dd className="mt-1 text-[15px] text-muted">{l}</dd>
            </div>
          ))}
        </dl>
        <p className="text-xs text-subtle">{c("sample")}</p>
      </section>

      {/* Work */}
      <section className="container-site flex flex-col gap-8 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead title={t("workH")} />
          <Link href="/work" className={buttonVariants({ variant: "outline" })}>{c("seeAllWork")}</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {works.map((w, i) => <WorkCard key={w.slug} w={w} i={i} />)}
        </div>
      </section>

      {/* Services */}
      <section className="mx-2 rounded-[1.75rem] bg-white py-16 md:py-24">
        <div className="container-site flex flex-col gap-10">
          <SectionHead title={t("svcH")} sub={t("svcSub")} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => {
              const Icon = SVC_ICONS[i];
              return (
                <article key={s.t} className="flex flex-col gap-4 rounded-3xl bg-cloud p-6">
                  <span className={cn("grid size-12 place-items-center rounded-2xl", i % 2 ? "bg-red text-white" : "bg-navy text-white")}>
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h3 className="font-display text-2xl">{s.t}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{s.d}</p>
                  <ul className="mt-auto flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy">{tag}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="mx-2 mt-2 overflow-hidden rounded-[1.75rem] bg-night py-16 text-white md:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <SectionHead dark kicker={t("aiK")} title={t("aiH")} sub={t("aiSub")} />
            <Link href="/ai" className={cn(buttonVariants({ variant: "light", size: "lg" }), "self-start")}>{t("aiBtn")}</Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {ais.map(([title, sub], i) => {
              const Icon = AI_ICONS[i];
              return (
                <li key={title} className="flex flex-col gap-3 rounded-3xl bg-white/[.06] p-6 ring-1 ring-white/10">
                  <Icon aria-hidden className="size-7 text-red-bright" />
                  <b className="text-lg">{title}</b>
                  <span className="text-[15px] text-white/70">{sub}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Packages */}
      <section className="container-site flex flex-col gap-8 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead kicker={t("pkK")} title={t("pkH")} sub={t("pkSub")} />
          <Link href="/packages" className={buttonVariants({ variant: "outline" })}>{t("pkAll")}</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {packs.map((p) => (
            <PackageCard key={p.t} p={p} cta={t("pkStart")} labels={{ time: c("timeline"), team: c("team"), get: c("get") }} />
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mx-2 rounded-[1.75rem] bg-white py-16 md:py-24">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead title={t("howH")} sub={t("howSub")} />
            <Link href="/how-we-work" className={buttonVariants({ variant: "outline" })}>{t("howMore")}</Link>
          </div>
          <ol className="grid gap-4 md:grid-cols-4">
            {steps.map(([title, time, d], i) => (
              <li key={title} className="flex flex-col gap-3 rounded-3xl bg-cloud p-6">
                <span className="font-display grid size-11 place-items-center rounded-full bg-navy text-lg text-white">{i + 1}</span>
                <h3 className="font-display text-2xl">{title}</h3>
                <span className="text-sm font-semibold text-red">{time}</span>
                <p className="text-[15px] leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stories */}
      <section className="container-site flex flex-col gap-8 py-16 md:py-24">
        <SectionHead kicker={t("stK")} title={t("stH")} />
        <div className="grid gap-4 md:grid-cols-3">
          {stories.map((s, i) => (
            <figure key={s.n} className={cn("flex flex-col gap-6 rounded-[1.75rem] p-7", i === 0 ? "bg-navy text-white" : "bg-white")}>
              <Quote aria-hidden className={cn("size-8", i === 0 ? "text-red-bright" : "text-red")} />
              <blockquote className="font-display text-xl leading-snug">{s.q}</blockquote>
              <figcaption className="mt-auto">
                <b className="block">{s.n}</b>
                <span className={cn("text-sm", i === 0 ? "text-white/75" : "text-subtle")}>{s.r}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="text-xs text-subtle">{c("sample")}</p>
      </section>

      {/* FAQ */}
      <section className="container-site grid gap-8 pb-16 md:grid-cols-[1fr_1.6fr] md:pb-24">
        <SectionHead title={t("faqH")} />
        <Faq items={t.raw("faqs") as [string, string][]} />
      </section>

      <ClosingCta title={t("endH")} sub={t("endSub")} cta={n("cta")} wa={c("whatsapp")} />
    </>
  );
}
