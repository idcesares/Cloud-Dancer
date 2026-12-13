import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage renders key sections", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator("#hero")).toBeVisible();
  await expect(page.locator("#about")).toBeVisible();
  await expect(page.locator("#projects")).toBeVisible();
  await expect(page.locator("#skills")).toBeVisible();
  await expect(page.locator("#experience")).toBeVisible();
  await expect(page.locator("#principles")).toBeVisible();
  await expect(page.locator("#faq")).toBeVisible();
  await expect(page.locator("#contact")).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.screenshot({ path: test.info().outputPath("desktop.png") });

  await page.click("nav >> text=Projects");
  await expect(page).toHaveURL(/#projects/);

  const accessibilityScanResults = await new AxeBuilder({ page })
    .include("main")
    .disableRules(["color-contrast"])
    .analyze();
  expect(accessibilityScanResults.violations).toEqual([]);
});

test("mobile navigation closes after selecting a section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.screenshot({ path: test.info().outputPath("mobile.png") });
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog");
  await expect(menu).toHaveAccessibleName(/.+/);
  await menu.getByRole("link", { name: "Projects" }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#projects/);
  await expect(page.locator("#projects")).toBeInViewport();
});
