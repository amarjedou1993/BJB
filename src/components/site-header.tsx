"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { LogoMark } from "@/components/logo";
import { LanguageSwitch } from "@/components/language-switch";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export const NAV = [
  { key: "work", href: "/work" },
  { key: "services", href: "/services" },
  { key: "ai", href: "/ai" },
  { key: "how", href: "/how-we-work" },
  { key: "about", href: "/about" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 px-2 pt-2">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-4 rounded-3xl bg-white/90 px-4 shadow-[0_1px_0_rgba(20,19,46,.06)] backdrop-blur-xl md:px-6">
        <Link href="/" aria-label={t("home")} className="flex items-center gap-2.5">
          <LogoMark className="h-9" title="BJB" />
        </Link>
        <nav aria-label={t("main")} className="ms-4 hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.key}
              href={n.href}
              aria-current={isCurrent(n.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-3 py-2 text-[15px] font-medium text-muted transition-colors hover:text-navy",
                isCurrent(n.href) && "font-semibold text-navy",
              )}
            >
              {t(n.key)}
            </Link>
          ))}
        </nav>
        <div className="flex-1" />
        <LanguageSwitch className="hidden md:flex" />
        <Link href="/client" className="hidden px-2 text-[15px] font-medium text-ink hover:text-navy lg:inline">
          {t("client")}
        </Link>
        <Link href="/start" className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
          {t("cta")}
        </Link>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? t("close") : t("menu")}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div
          id="site-menu"
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
          className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto bg-night px-5 pt-6 pb-10 text-white lg:hidden"
        >
          <nav aria-label={t("main")} className="flex flex-col">
            {NAV.map((n) => (
              <Link
                key={n.key}
                href={n.href}
                aria-current={isCurrent(n.href) ? "page" : undefined}
                className="font-display border-b border-white/10 py-4 text-3xl"
              >
                {t(n.key)}
              </Link>
            ))}
            <Link href="/client" className="border-b border-white/10 py-4 text-lg font-semibold">
              {t("client")}
            </Link>
          </nav>
          <div className="mt-8 flex flex-col gap-4">
            <Link href="/start" className={buttonVariants({ size: "lg" })}>
              {t("cta")}
            </Link>
            <LanguageSwitch tone="dark" className="self-start" />
          </div>
        </div>
      )}
    </header>
  );
}
