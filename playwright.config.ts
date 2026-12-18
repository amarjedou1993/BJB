import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests. `pnpm test:e2e` starts the app on port 3000 (or reuses one already running)
 * and runs every test in tests/e2e. Set BASE_URL to test another address.
 * Needs the database running and seeded: `pnpm db:setup`.
 */
const baseURL = process.env.BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "tests/e2e",
  // Rebuilds the test client's sample project and signs the test clients in once.
  globalSetup: "./tests/e2e/global-setup.ts",
  timeout: 60_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "off",
    // A visitor who already answered the cookie banner; tests/e2e/cookies.spec.ts starts without it.
    storageState: ".local/e2e/consent.json",
    // Only to point at a browser installed somewhere else; leave unset on your computer.
    launchOptions: process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } }, testIgnore: /client-phone/ },
    { name: "phone", use: { ...devices["Pixel 7"] }, testMatch: /pages|start|client-phone/ },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "pnpm dev", url: `${baseURL}/fr`, reuseExistingServer: true, timeout: 180_000 },
});
