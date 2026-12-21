import { alts } from "@/lib/seo";
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";
import { getViewer, isTeam } from "@/lib/access";
import { db } from "@/lib/db";
import { getPublicSite, publicShowcase, showcaseSlugs, type PublicShowcase } from "@/lib/site-content";

type P = PageProps<"/[locale]/work/[slug]">;
const pick = (t: { en: string; fr: string; ar: string }, l: string) => (t[l as "en"] || t.en || t.fr || t.ar || "").trim();

/** Every published case study is built ahead; a new one renders on its first visit. */
export async function generateStaticParams() {
  const site = await getPublicSite();
  const slugs = (site?.showcases ?? []).map((x) => ({ slug: x.slug }));
  return slugs.length ? slugs : [{ slug: "fleetline" }];
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const x = (await getPublicSite())?.showcases.find((s) => s.slug === slug);
  if (!x) return { title: "BJB" };
  const who = x.study.anon ? pick(x.study.alias, locale) : x.client;
  return { alternates: alts(locale, `/work/${slug}`), title: [who, pick(x.title, locale)].filter(Boolean).join(": "), description: pick(x.study.lede, locale) || pick(x.outcome, locale) };
}

function CaseBoard({ cs }: { cs: PublicShowcase }) {
  return <Board name="case-study" mobile="mobile-case" props={{ cs }} mobileProps={{ cs }} lazy />;
}

/** A showcase that is not on the site yet: only the team sees its page (Preview in the studio). */
async function Draft({ slug }: { slug: string }) {
  await connection();
  const v = await getViewer();
  if (!v || !isTeam(v)) notFound();
  const x = await db.showcase.findUnique({ where: { slug } });
  if (!x) notFound();
  return <CaseBoard cs={publicShowcase(x)} />;
}

/** The page reads its address inside Suspense, so every case study link shares one prefetched
 *  shell (unknown addresses and drafts for visitors are already a 404 from the proxy). */
export default function Page({ params }: P) {
  return (
    <Suspense fallback={null}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

async function CaseStudy({ params }: { params: P["params"] }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const x = (await getPublicSite())?.showcases.find((s) => s.slug === slug);
  if (x) return <CaseBoard cs={x} />;
  if (!(await showcaseSlugs()).includes(slug)) notFound();
  return <Draft slug={slug} />;
}
