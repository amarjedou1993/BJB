"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

const LABELS = [
  { code: "fr", short: "FR", name: "Français" },
  { code: "ar", short: "ع", name: "العربية" },
  { code: "en", short: "EN", name: "English" },
] as const;

export function LanguageSwitch({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");
  return (
    <nav
      aria-label={t("language")}
      className={cn(
        "flex gap-0.5 rounded-full p-1",
        tone === "light" ? "bg-navy-50" : "bg-white/10",
        className,
      )}
    >
      {LABELS.map((l) => {
        const on = l.code === locale;
        return (
          <Link
            key={l.code}
            href={pathname}
            locale={l.code}
            lang={l.code}
            hrefLang={l.code}
            aria-current={on ? "true" : undefined}
            aria-label={l.name}
            className={cn(
              "grid min-h-9 min-w-11 place-items-center rounded-full px-3 text-[13px] font-bold transition-colors",
              on
                ? tone === "light"
                  ? "bg-navy text-white"
                  : "bg-white text-navy"
                : tone === "light"
                  ? "text-muted hover:text-navy"
                  : "text-white/80 hover:text-white",
            )}
          >
            {l.short}
          </Link>
        );
      })}
    </nav>
  );
}
