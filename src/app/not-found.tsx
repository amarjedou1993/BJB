import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/reem-kufi";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "./globals.css";
import { ErrorPage } from "@/components/error-page";

// For paths outside the locale routes; the page picks its language from the address.
export default function RootNotFound() {
  return (
    <html lang="fr">
      <body>
        <ErrorPage code="404" />
      </body>
    </html>
  );
}
