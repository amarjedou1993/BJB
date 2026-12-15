import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests. `npm run test:e2e` starts the app on port 3000 (or reuses one already running)
 * and runs every test in tests/e2e. Set BASE_URL to test another address.
 * Needs the database running and seeded: `npm run db:up && npm run db:migrate && npm run db:seed`.
 */
const baseURL = process.env.BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL, trace: "off" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"] }, testMatch: /pages|start/ },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "npm run dev", url: `${baseURL}/fr`, reuseExistingServer: true, timeout: 180_000 },
});
