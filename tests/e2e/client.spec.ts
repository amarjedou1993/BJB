import { expect, test } from "@playwright/test";
import { E2E_CLIENT, OTHER_CLIENT, stateFile } from "./global-setup";
import { e2eProjectId, one } from "./db";
import { open } from "./helpers";

/**
 * The client space on real data, signed in as the test client (e2e@bjb.local). The sample
 * project is rebuilt before every run, so these tests run in order and build on each other.
 */
test.describe.configure({ mode: "serial" });
test.use({ storageState: stateFile(E2E_CLIENT) });

const png = (name: string) => ({
  name,
  mimeType: "image/png",
  buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==", "base64"),
});
const row = (page: import("@playwright/test").Page, text: string) => page.locator(".xmr", { hasText: text }).first();

test("the inbox shows the project's messages and the screens to approve", async ({ page }) => {
  await open(page, "/en/client");
  await expect(page.locator(".xmr")).toHaveCount(6);
  await row(page, "Key screens v3").click();
  // The three screens in the stacked gallery are real uploaded pictures.
  const imgs = page.locator(".xfan img");
  await expect(imgs).toHaveCount(3);
  for (const img of await imgs.all()) {
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test("a reply is saved and still there after a reload", async ({ page }) => {
  const text = `Looks good, thanks (${Date.now()})`;
  await open(page, "/en/client");
  await row(page, "Arabic labels").click();
  await page.locator("#xreply").fill(text);
  await page.locator("#xreply").press("Control+Enter");
  await expect(page.getByText(text)).toBeVisible();
  await expect.poll(async () => (await one(`select 1 from "Message" where body = $1`, [text])) !== undefined).toBe(true);
  await page.reload();
  await row(page, "Arabic labels").click();
  await expect(page.getByText(text)).toBeVisible();
});

test("approving the screens marks the milestone approved", async ({ page }) => {
  await open(page, "/en/client");
  await row(page, "Key screens v3").click();
  await page.locator(".xapb .btn.bp").click();
  await expect.poll(async () => (await one<{ status: string }>(
    `select status from "Milestone" where title = 'Key screens v3' and "projectId" = $1`, [await e2eProjectId()],
  ))?.status).toBe("approved");
});

test("a payment receipt is sent and the invoice waits for the check", async ({ page }) => {
  await open(page, "/en/client?view=invoices");
  await page.locator(".xmt", { hasText: "Masrvi" }).first().click();
  await page.locator('input[type=file][accept="image/*,application/pdf"]').first().setInputFiles(png("receipt.png"));
  await expect.poll(async () => (await one<{ status: string }>(
    `select status from "Invoice" where number = 'TST-0043' and "projectId" = $1`, [await e2eProjectId()],
  ))?.status).toBe("receipt_uploaded");
  const r = await one<{ method: string }>(`select r.method from "Receipt" r join "Invoice" i on i.id = r."invoiceId" where i."projectId" = $1`, [await e2eProjectId()]);
  expect(r?.method).toBe("masrvi");
});

test("an uploaded file shows in Files and can be downloaded", async ({ page }) => {
  await open(page, "/en/client?view=files");
  await page.locator(".xbtn input[type=file]").setInputFiles(png("route-sketch.png"));
  await expect(page.getByText("route-sketch").first()).toBeVisible();
  // The card shows while the upload is still being saved: wait for the row.
  const projectId = await e2eProjectId();
  const find = () => one<{ id: string }>(`select id from "FileAsset" where name = 'route-sketch.png' and "projectId" = $1`, [projectId]);
  await expect.poll(async () => (await find()) !== undefined).toBe(true);
  const f = await find();
  const res = await page.request.get(`/api/files/${f!.id}`);
  expect(res.status()).toBe(200);
  expect((await res.body()).length).toBeGreaterThan(50);
});

test("a new request goes through the three steps and is saved", async ({ page }) => {
  const desc = `Add a delivery photo step for drivers (${Date.now()})`;
  await open(page, "/en/client?view=request");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator(".xerr[role=alert]")).toBeVisible(); // too short
  await page.locator("#desc").fill(desc);
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Request sent")).toBeVisible();
  expect(await one(`select 1 from "ClientRequest" where description = $1`, [desc])).toBeTruthy();
  await one(`delete from "ClientRequest" where description = $1 returning id`, [desc]);
});

test("a review is posted", async ({ page }) => {
  const text = `Clear updates every week (${Date.now()})`;
  await open(page, "/en/client?view=feedback");
  await page.locator(".star").nth(4).click();
  await page.locator("#rev").fill(text);
  await page.getByRole("button", { name: "Post review" }).click();
  await expect.poll(async () => (await one<{ stars: number }>(`select stars from "Review" where text = $1`, [text]))?.stars).toBe(5);
  // The studio's review list and the public site stay as they were.
  await one(`delete from "Review" where text = $1 returning id`, [text]);
});

test("Arabic reads right to left and the home view opens", async ({ page }) => {
  await open(page, "/ar/client?view=home");
  await expect(page.locator("[dir=rtl]").first()).toBeVisible();
  await open(page, "/en/client?view=home");
  await expect(page.getByText("Driver dispatch app").first()).toBeVisible();
});

test.describe("another client", () => {
  test.use({ storageState: stateFile(OTHER_CLIENT) });

  test("sees only their own project and cannot open the test client's files", async ({ page }) => {
    await open(page, "/en/client");
    await expect(page.getByText("Pharmacy stock app").first()).toBeVisible();
    await expect(page.getByText("Driver dispatch app")).toHaveCount(0);
    const f = await one<{ id: string }>(`select id from "FileAsset" where "projectId" = $1 limit 1`, [await e2eProjectId()]);
    expect((await page.request.get(`/api/files/${f!.id}`)).status()).toBe(404);
  });

  test("cannot upload into the test client's project", async ({ page }) => {
    await open(page, "/en/client");
    const res = await page.request.post("/api/files", {
      multipart: { projectId: await e2eProjectId(), folder: "Designs", file: png("x.png") },
    });
    expect(res.status()).toBe(403);
  });
});

test.describe("signed out", () => {
  test.use({ storageState: { cookies: [], origins: [] } });
  test("cannot upload or download files", async ({ request }) => {
    expect((await request.post("/api/files", { multipart: { projectId: "x", file: png("x.png") } })).status()).toBe(401);
    const f = await one<{ id: string }>(`select id from "FileAsset" limit 1`);
    expect([401, 404]).toContain((await request.get(`/api/files/${f!.id}`)).status());
  });
});
