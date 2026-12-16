import { getLocale } from "next-intl/server";
import { ErrorPage } from "@/components/error-page";

export default async function NotFound() {
  return <ErrorPage code="404" locale={await getLocale()} />;
}
