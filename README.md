# BJB web app

The BJB SUARL website, client space and admin, in French, Arabic and English.

This first part is the public site and the "Start a project" form. The client space,
admin, database and sign in come next.

## Stack

- Next.js 16 (App Router, Cache Components) with TypeScript
- Tailwind CSS 4, with the brand colours in `src/app/globals.css`
- next-intl for `/fr`, `/ar` (right to left) and `/en`; text lives in `messages/*.json`
- Zod for form validation, shared by the browser and the server
- Fonts are bundled with Fontsource, so builds need no font download

## Run it

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /fr)
npm run build && npm start
npm run lint
```

## Where things are

| Path | What |
| --- | --- |
| `src/app/[locale]/` | One folder per page |
| `src/components/` | Header, footer, logo, cards, form |
| `src/i18n/` | Locales and localized links |
| `src/proxy.ts` | Sends visitors to their language |
| `messages/` | All words on the site, one file per language |
| `public/brand/` | Logo files |

## Adding or changing text

Edit the same key in `messages/fr.json`, `messages/ar.json` and `messages/en.json`.
Every file must have the same keys, or the build fails for that language.

## Not done yet

- The project form checks and logs each brief, but does not save it yet. Saving,
  the AI draft scope and the WhatsApp and email notices come with the database step.
- Contact numbers, the About story and team photos are placeholders in `[BRACKETS]`.
- Case study pages, client space, admin and sign in.
