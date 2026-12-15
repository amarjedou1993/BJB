import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";

export default async function NotFound() {
  const t = await getTranslations("pages.notFound");
  return (
    <section className="mx-2 mt-2 rounded-[1.75rem] bg-white">
      <div className="container-site flex flex-col items-center gap-6 py-24 text-center">
        <LogoMark className="h-24 opacity-90" title="" />
        <p className="font-display text-7xl text-navy">404</p>
        <h1 className="font-display max-w-2xl text-3xl md:text-5xl">{t("h")}</h1>
        <p className="text-lg text-muted">{t("sub")}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonVariants({ size: "lg" })}>{t("home")}</Link>
          <Link href="/work" className={buttonVariants({ variant: "outline", size: "lg" })}>{t("work")}</Link>
        </div>
      </div>
    </section>
  );
}
