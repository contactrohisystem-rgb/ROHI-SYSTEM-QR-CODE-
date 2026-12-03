import { expect, test } from "@playwright/test";

test.describe("home page smoke", () => {
  test("renders the ROHI SYSTEM title with Portuguese page language", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/ROHI SYSTEM/);
    await expect(page.getByRole("heading", { level: 1, name: "ROHI SYSTEM" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.lang)).toBe("pt");
  });

  test("fits the viewport without horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => {
      const el = document.scrollingElement;
      return el ? el.scrollWidth - el.clientWidth : 0;
    });
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
