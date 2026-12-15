import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "@/components/logo";
import { LanguageSwitch } from "@/components/language-switch";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const n = await getTranslations("nav");
  const cols = [
    { h: t("studio"), links: [["/work", n("work")], ["/services", n("services")], ["/ai", n("ai")], ["/packages", t("packages")]] },
    { h: t("help"), links: [["/how-we-work", n("how")], ["/about", n("about")], ["/contact", t("contact")], ["/client", n("client")]] },
  ];
  return (
    <footer className="mx-2 mt-2 mb-2 rounded-[1.75rem] bg-night text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-5">
          <LogoMark tone="onDark" className="h-12 self-start" />
          <p className="max-w-xs text-[15px] leading-relaxed text-white/75">{t("tagline")}</p>
          <Link href="/start" className={cn(buttonVariants(), "self-start")}>
            {n("cta")}
          </Link>
        </div>
        {cols.map((c) => (
          <nav key={c.h} aria-label={c.h} className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold tracking-wider text-white/60 uppercase">{c.h}</h2>
            {c.links.map(([href, label]) => (
              <Link key={href} href={href} className="min-h-8 text-[15px] text-white/90 hover:text-white">
                {label}
              </Link>
            ))}
          </nav>
        ))}
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wider text-white/60 uppercase">{t("contact")}</h2>
          <p className="text-[15px] text-white/90">{t("place")}</p>
          <p className="text-sm text-white/65">{t("placeSub")}</p>
          <LanguageSwitch tone="dark" className="mt-2 self-start" />
        </div>
      </div>
      <div className="container-site flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 py-6 text-sm text-white/65">
        <span>{t("rights", { year: 2026 })}</span>
        <span className="flex-1" />
        <Link href="/privacy" className="hover:text-white">{t("privacy")}</Link>
        <Link href="/terms" className="hover:text-white">{t("terms")}</Link>
      </div>
    </footer>
  );
}
