import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Board } from "@/components/v13/boards";

export const metadata: Metadata = { title: "Admin states" };

export default async function Page({ params }: PageProps<"/[locale]/admin/states">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Board name="admin-states" />;
}
