import { getLocale } from "next-intl/server";
import { ErrorPage } from "@/components/error-page";

/** A sign-in link that expired or was already used. */
export default async function Unauthorized() {
  return <ErrorPage code="401" locale={await getLocale()} />;
}
