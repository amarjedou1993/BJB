import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="main" mobile="mobile-home" lazy />;
}
