import { getLocale } from "next-intl/server";
import { ErrorPage } from "@/components/error-page";

/** A signed-in person opened a space that is not theirs, e.g. a client on the admin. */
export default async function Forbidden() {
  return <ErrorPage code="403" locale={await getLocale()} />;
}
