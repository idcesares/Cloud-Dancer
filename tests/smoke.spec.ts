import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { experience } from "../content/experience";
import { navigation, sections } from "../content/sections";
import { siteConfig } from "../content/site";

test.use({ reducedMotion: "reduce" });

test("homepage and navigation reflect the enabled sections", async ({ page }) => {
  await page.goto("/");
  for (const { id } of sections) await expect(page.locator(`#${id}`)).toBeVisible();
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await expect(page.getByLabel("Scroll to top")).toHaveCount(0);
  const links = page.getByRole("navigation", { name: "Primary" }).getByRole("link");
  await expect(links).toHaveCount(navigation.length);
  const target =
    navigation.find((link) => link.href === "#projects") ??
    navigation.find((link) => link.href === "#contact");
  if (target) {
    const link = page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: target.label, exact: true });
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${target.href}$`));
    await expect(link).toHaveAttribute("aria-current", "location");
    await expect(page.locator(target.href)).toBeInViewport();
    await page.getByLabel("Scroll to top").click();
    await expect(page.getByLabel("Scroll to top")).toHaveCount(0);
  }
});

test("both themes pass full-page accessibility checks", async ({ page }) => {
  await page.goto("/");
  for (const theme of ["light", "dark"]) {
    if (theme === "dark") await page.getByLabel("Toggle theme").click();
    await expect(page.locator("html")).toHaveClass(new RegExp(theme));
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await page.screenshot({ path: test.info().outputPath(`${theme}.png`) });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }
  if (await page.locator("#projects").count()) {
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page
      .locator("#projects img")
      .evaluateAll((images) =>
        Promise.all(images.map((image) => (image as HTMLImageElement).decode())),
      );
    await page.locator("#projects").screenshot({
      path: test.info().outputPath("projects.png"),
      style: "header, a[aria-label='Scroll to top'] { visibility:hidden; }",
    });
  }
});

test("mobile navigation closes after selecting a section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.screenshot({ path: test.info().outputPath("mobile.png") });
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog");
  await expect(menu).toHaveAccessibleName(/.+/);
  const item = navigation.find((n) => n.href === "#projects") ?? navigation[0];
  await menu.getByRole("link", { name: item.label, exact: true }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(new RegExp(`${item.href}$`));
  await expect(page.locator(item.href)).toBeInViewport();
});

test("content and metadata share the configured origin", async ({ page, request }) => {
  await page.goto("/");
  const url = siteConfig.links.website;
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
  for (const entity of schema["@graph"]) expect(entity.url).toBe(url);
  expect(await (await request.get("/robots.txt")).text()).toContain(`${url}/sitemap.xml`);
  expect(await (await request.get("/sitemap.xml")).text()).toContain(`<loc>${url}</loc>`);
  const markdown = await (await request.get("/index.md")).text();
  const index = await (await request.get("/llms.txt")).text();
  expect(markdown).toContain(siteConfig.hero.availability);
  for (const section of sections) expect(index).toContain(`${url}/#${section.id}`);
});

test.describe("without JavaScript", () => {
  test.use({
    javaScriptEnabled: false,
    reducedMotion: "no-preference",
    viewport: { width: 390, height: 844 },
  });
  test("the introduction, mobile links and full experience are readable", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#hero .fade-in").first()).toHaveCSS("opacity", "1");
    await expect(page.getByRole("navigation", { name: "Sections" })).toBeVisible();
    for (const entry of experience)
      await expect(
        page.locator("#experience").getByText(entry.company, { exact: true }).first(),
      ).toBeVisible();
  });
});
