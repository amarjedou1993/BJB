# BJB web app

The BJB SUARL website, client space and admin, in French, Arabic and English.

The public site is built from the v13 mockups (`design/v13`). Briefs from "Start a project"
are saved to the database, and sign-in works: clients by email link, the team by password
and a 6-digit code from an authenticator app.

## Run it on your computer (VS Code)

You need, once:

1. **Node.js 22 LTS or newer** (https://nodejs.org)
2. **pnpm**: in a terminal run `npm install -g pnpm`, or `corepack enable pnpm`
3. **A database**, either:
   - **Docker Desktop** (https://www.docker.com/products/docker-desktop). On Windows choose
     "All-users installation" so it can turn on the Windows features it needs, then restart.
   - or a free **Neon** database (https://neon.tech), if Docker will not install. Copy its
     connection string into `DATABASE_URL` in `.env` and `.env.local` (see below).
4. **VS Code**. Open this folder and click **Install** when it suggests the recommended
   extensions (ESLint, Tailwind, Prisma, Playwright, Docker, i18n Ally).

Then, in the VS Code terminal (**Terminal > New Terminal**), one line at a time:

```bash
pnpm install                      # also prepares the database client
cp .env.example .env              # settings for the Prisma tools
cp .env.example .env.local        # settings for the app (same values)
pnpm db:setup                     # starts the database, makes the tables, adds sample data
pnpm dev                          # http://localhost:3000
```

With Neon instead of Docker, replace `pnpm db:setup` by `pnpm db:deploy` then `pnpm db:seed`.

`pnpm db:setup` prints the team login and writes it to `.local/team-2fa.txt` (kept out of git):
an email, a password and an authenticator key. Add the key to Google Authenticator, 1Password
or Authy (choose "enter a setup key") to get the 6-digit codes.

### Windows notes

- If PowerShell says "running scripts is disabled", run this once:
  `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`. Or pick "Command Prompt" from the
  ˅ next to + in the terminal panel (there, use `copy` instead of `cp`).
- Windows PowerShell 5 does not understand `&&`: run commands one by one.
- Install with pnpm only. Do not run `npm install` in this folder: it ignores `pnpm-lock.yaml`
  and can pull other versions. If that happened, run `git checkout -- package.json`,
  delete `node_modules`, and run `pnpm install` again.
- `pnpm boards` needs Git Bash and Python; you only need it when the mockup boards change.

### Try it

| What | Where |
| --- | --- |
| Site | http://localhost:3000/fr (also `/ar` and `/en`) |
| Start a project | http://localhost:3000/fr/start. The brief is saved; the team email shows in the outbox |
| Client sign-in | http://localhost:3000/fr/sign-in with `client@bjb.local` (Aminata, project "Driver dispatch app") or `client2@bjb.local` (Khadija, "Pharmacy stock app"), then open the link at http://localhost:3000/dev/outbox |
| Client space | http://localhost:3000/fr/client after signing in: inbox, approvals, plan, files, invoices with receipt upload, new request and review, all saved in the database. Add `?view=files` (or `home`, `project`, `invoices`, `request`, `feedback`) to open a tab directly |
| Team sign-in | http://localhost:3000/fr/sign-in/team with the login from `.local/team-2fa.txt` |
| Emails sent | http://localhost:3000/dev/outbox (only while running `pnpm dev`) |
| Database | `pnpm db:studio`, opens Prisma Studio in the browser |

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
pnpm test:install       # once: downloads the browser the tests use
pnpm test:e2e           # starts the app if it is not running, then runs every test
pnpm test:e2e:ui        # same, in a window where you can watch each step
pnpm test:e2e:report    # opens the last report
```

The tests open every page in French, Arabic and English, on a desktop screen and a phone
screen, and check there are no errors and nothing sticks out sideways. They also send a brief
through "Start a project", sign in as a client with the email link, and sign in as the team
with a password and a real authenticator code. They need the database running and seeded.

The client space tests (`client.spec.ts`, `client-phone.spec.ts`) sign in as `e2e@bjb.local`,
which has its own copy of the sample project. That copy is rebuilt before every run, so
approving, replying or paying in the tests never touches the project you click through by hand.
They also check that one client cannot see or upload into another client's project.

### Useful commands

| Command | What it does |
| --- | --- |
| `pnpm db:up` / `db:down` | Start or stop the database (Docker) |
| `pnpm db:migrate` | After changing `prisma/schema.prisma`: makes a migration and applies it |
| `pnpm db:reset` | Empties the database, makes the tables again and adds the sample data |
| `SEED_RESET=1 pnpm db:seed` | Puts the sample client projects back as new, keeping everything else (PowerShell: `$env:SEED_RESET=1; pnpm db:seed; Remove-Item Env:SEED_RESET`) |
| `pnpm typecheck` / `lint` / `build` | Checks |
| `pnpm boards` | Rebuilds the pages in `src/components/v13/gen` from `design/v13` |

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
| `tools/dc2jsx.py` | Turns a board into a React component (`pnpm boards`) |
| `src/components/v13/gen/` | Generated pages; do not edit by hand |
| `messages/v13/` | French and Arabic text for the boards |
| `tools/make-client-live.py` | Builds the live client boards (`ClientLive`, `MobileClientLive`) from the v13 client boards, with `tools/client-live*.js` as their logic |
| `src/lib/client-space.ts` | Loads everything the client space shows, for the signed-in client |
| `src/app/[locale]/client/actions.ts` | What clients can do: reply, approve, send a receipt, request, review |
| `src/app/api/files/` | File upload and download, with access checks; files live in `.storage/` |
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
- The admin still shows the mockup data; wiring it to the database comes next.
- Payment receipts wait in the database for the team to check; the admin screen for that comes with the admin.
- Contact numbers, the About story and team photos are placeholders in `[BRACKETS]`.
