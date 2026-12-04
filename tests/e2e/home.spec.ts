import { expect, test } from "@playwright/test";

test.describe("Phase 1 frontend foundation", () => {
  test("renders the Portuguese home page and truthful demo boundary", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/ROHI SYSTEM/);
    await expect(page.getByRole("heading", { level: 1, name: "ROHI SYSTEM." })).toBeVisible();
    await expect(page.getByText(/Esta demonstração usa apenas dados sintéticos/i)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.lang)).toBe("pt");
  });

  test("provides English home copy and document language", async ({ page }) => {
    await page.goto("/?lang=en");
    await expect(page.getByText("Phase 1 — frontend foundation")).toBeVisible();
    await expect(page.getByText(/synthetic data only/i)).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.lang)).toBe("en");
  });

  test("opens the manager shell with disabled module placeholders", async ({ page }) => {
    await page.goto("/app/rohi-demo/manager");
    await expect(page.getByRole("heading", { level: 1, name: "Gestor" })).toBeVisible();
    await expect(page.getByText("Sem dados em tempo real")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Pedidos", level: 2 })).toBeVisible();
  });

  test("renders waiter and kitchen role-specific shells", async ({ page }) => {
    await page.goto("/app/rohi-demo/waiter");
    await expect(page.getByRole("heading", { level: 1, name: "Empregado de mesa" })).toBeVisible();
    await page.goto("/app/rohi-demo/kitchen");
    await expect(page.getByRole("heading", { level: 1, name: "Cozinha" })).toBeVisible();
  });

  test("renders the customer shell without a staff sidebar", async ({ page }) => {
    await page.goto("/r/rohi-demo");
    await expect(page.getByRole("heading", { level: 1, name: "Bem-vindo" })).toBeVisible();
    await expect(page.getByText(/Nenhum pedido foi criado ou enviado/i)).toBeVisible();
    await expect(page.locator(".sidebar")).toHaveCount(0);
  });

  test("shows a safe service error for the deterministic error fixture", async ({ page }) => {
    await page.goto("/r/rohi-demo-error");
    await expect(page.locator(".state-panel--error")).toContainText(
      "Não foi possível carregar esta demonstração",
    );
    await expect(page.getByText(/Nenhuma operação foi enviada/i)).toBeVisible();
  });

  test("returns not found for unknown restaurant slugs", async ({ page }) => {
    const response = await page.goto("/r/not-a-real-restaurant");
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/Restaurante não encontrado/i)).toBeVisible();
  });

  test("uses an inline navigation disclosure on mobile and a sidebar on desktop", async ({ page }) => {
    await page.goto("/app/rohi-demo/manager");
    const width = page.viewportSize()?.width ?? 0;
    if (width <= 900) {
      await expect(page.locator(".mobile-navigation")).toBeVisible();
      await expect(page.locator(".sidebar")).toBeHidden();
    } else {
      await expect(page.locator(".sidebar")).toBeVisible();
      await expect(page.locator(".mobile-navigation")).toBeHidden();
    }
  });

  test("keeps all foundation routes free of horizontal overflow", async ({ page }) => {
    for (const route of ["/", "/r/rohi-demo", "/app/rohi-demo/manager"]) {
      await page.goto(route);
      const overflow = await page.evaluate(() => {
        const element = document.scrollingElement;
        return element ? element.scrollWidth - element.clientWidth : 0;
      });
      expect(overflow, `horizontal overflow on ${route}`).toBeLessThanOrEqual(0);
    }
  });
});
