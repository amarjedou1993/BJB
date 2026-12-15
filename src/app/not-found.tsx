import Link from "next/link";

// Shown only for paths outside the locale routes; the localized 404 lives in [locale]/not-found.tsx.
export default function RootNotFound() {
  return (
    <html lang="fr">
      <body style={{ fontFamily: "system-ui", padding: 40 }}>
        <h1>404</h1>
        <Link href="/">BJB</Link>
      </body>
    </html>
  );
}
