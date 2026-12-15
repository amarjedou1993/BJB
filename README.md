# BJB web app

The BJB SUARL website, client space and admin, in French, Arabic and English.

The public site is built from the v13 mockups (`design/v13`). Briefs from "Start a project"
are saved to the database, and sign-in works: clients by email link, the team by password
and a 6-digit code from an authenticator app.

## Run it on your computer (VS Code)

You need, once:

1. **Node.js 22** (https://nodejs.org, the LTS installer)
2. **Docker Desktop** (https://www.docker.com/products/docker-desktop), running
3. **VS Code**, then open this folder and click **Install** when it suggests the
   recommended extensions (ESLint, Tailwind, Prisma, Playwright, Docker, i18n Ally)

Then, in the VS Code terminal (**Terminal > New Terminal**):

```bash
npm install                       # also prepares the database client
cp .env.example .env              # settings for the Prisma tools
cp .env.example .env.local        # settings for the app (same values)
npm run setup                     # starts the database, makes the tables, adds sample data
npm run dev                       # http://localhost:3000
```

`npm run setup` prints the team login and writes it to `.local/team-2fa.txt` (kept out of git):
an email, a password and an authenticator key. Add the key to Google Authenticator, 1Password
or Authy (choose "enter a setup key") to get the 6-digit codes.

### Try it

| What | Where |
| --- | --- |
| Site | http://localhost:3000/fr (also `/ar` and `/en`) |
| Start a project | http://localhost:3000/fr/start. The brief is saved; the team email shows in the outbox |
| Client sign-in | http://localhost:3000/fr/sign-in with `client@bjb.local`, then open the link at http://localhost:3000/dev/outbox |
| Team sign-in | http://localhost:3000/fr/sign-in/team with the login from `.local/team-2fa.txt` |
| Emails sent | http://localhost:3000/dev/outbox (only while running `npm run dev`) |
| Database | `npm run db:studio`, opens Prisma Studio in the browser |

No email leaves your computer unless you put a Resend key in `.env.local`.

### VS Code buttons

- **Terminal > Run Task…** lists everything: start or stop the database, reset it, dev server,
  type check, lint, production build, tests, test UI, and rebuilding the pages from the boards.
- **Run and Debug** (left bar) has "Next.js: debug server", "debug in Chrome", "full stack",
  and "Seed: debug". Breakpoints in `src/` work.
- **Testing** (flask icon, from the Playwright extension) shows every test; click ▶ to run one
  and tick "Show browser" to watch it.

### Tests

```bash
npm run test:e2e        # starts the app if it is not running, then runs every test
npm run test:e2e:ui     # same, in a window where you can watch each step
npm run test:e2e:report # opens the last report
```

The tests open every page in French, Arabic and English, on a desktop screen and a phone
screen, and check there are no errors and nothing sticks out sideways. They also send a brief
through "Start a project", sign in as a client with the email link, and sign in as the team
with a password and a real authenticator code. They need the database running and seeded.

### Useful commands

| Command | What it does |
| --- | --- |
| `npm run db:up` / `db:down` | Start or stop the database (Docker) |
| `npm run db:migrate` | After changing `prisma/schema.prisma`: makes a migration and applies it |
| `npm run db:reset` | Empties the database, makes the tables again and adds the sample data |
| `npm run typecheck` / `lint` / `build` | Checks |
| `npm run boards` | Rebuilds the pages in `src/components/v13/gen` from `design/v13` |

If port 5432 is already used by another PostgreSQL, stop it, or change the left number in
`docker-compose.yml` (for example `"5433:5432"`) and in `DATABASE_URL`.

## Stack

- Next.js 16 (App Router, Cache Components) with TypeScript
- Tailwind CSS 4, with the brand colours in `src/app/globals.css`
- next-intl for `/fr`, `/ar` (right to left) and `/en`; text lives in `messages/*.json`
- Zod for form validation, shared by the browser and the server
- PostgreSQL with Prisma 7 (`prisma/schema.prisma`, client generated into `src/generated`)
- Better Auth: email links for clients, password + authenticator code for the team
- Playwright for end-to-end tests (`tests/e2e`)
- Fonts are bundled with Fontsource, so builds need no font download

## Where things are

| Path | What |
| --- | --- |
| `src/app/[locale]/` | One folder per page |
| `design/v13/` | The approved mockup boards the pages are built from |
| `tools/dc2jsx.py` | Turns a board into a React component (`npm run boards`) |
| `src/components/v13/gen/` | Generated pages; do not edit by hand |
| `messages/v13/` | French and Arabic text for the boards |
| `src/lib/` | Database, sign-in and email |
| `prisma/` | Database tables, migrations and sample data |
| `src/components/` | Logo, sign-in gate and shared parts |
| `src/i18n/` | Locales and localized links |
| `src/proxy.ts` | Sends visitors to their language |
| `messages/` | All words on the site, one file per language |
| `public/brand/` | Logo files |

## Adding or changing text

Edit the same key in `messages/fr.json`, `messages/ar.json` and `messages/en.json`.
Every file must have the same keys, or the build fails for that language.

## Not done yet

- "Draft my scope" uses built-in rules; the Claude version comes next.
- Client space and admin show the mockup data; wiring them to the database comes after.
- Contact numbers, the About story and team photos are placeholders in `[BRACKETS]`.
