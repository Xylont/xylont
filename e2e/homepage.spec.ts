import { test, expect } from "@playwright/test";

test("homepage loads and displays all sections", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Observability that explains itself."
  );

  const main = page.getByRole("main");
  for (const name of [
    "Explainable by construction",
    "Why we are starting with software",
    "The first product: a visual software engineering environment",
    "In the first product, every change takes the same path",
    "Products",
    "From the blog",
  ]) {
    await expect(main.getByRole("heading", { level: 2, name })).toBeVisible();
  }

  // Shared shell
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
});

test("the level explorer keeps the selected entity across levels", async ({ page }) => {
  await page.goto("/");

  const levels = page.getByRole("group", { name: "Level of abstraction" });
  const selected = page.getByText("function:billing.invoice.Invoice.total");
  await expect(selected).toBeVisible();

  await levels.getByRole("button", { name: "Modules" }).click();
  await expect(page.getByRole("button", { name: /billing\.invoice/ })).toHaveAttribute(
    "aria-pressed",
    "true"
  );

  await levels.getByRole("button", { name: "Source" }).click();
  await expect(page.getByText("billing/invoice.py")).toBeVisible();
  await expect(selected).toBeVisible();
});

test("homepage CTAs navigate correctly", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");

  await expect(main.getByRole("link", { name: "Join the waitlist" }).first()).toHaveAttribute(
    "href",
    "/waitlist"
  );

  await main.getByRole("link", { name: "See the first product" }).click();
  await expect(page).toHaveURL("/products");
  await expect(page.getByRole("heading", { level: 1, name: "Products" })).toBeVisible();
});

test("main navigation reaches every section of the site", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });

  for (const [label, url, heading] of [
    ["Products", "/products", "Products"],
    ["Blog", "/blog", "Blog"],
    ["Partners", "/partners", "Partners"],
    ["About", "/about", "About Xylont"],
  ]) {
    await nav.getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(url);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
  }
});
