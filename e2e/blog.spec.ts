import { test, expect } from "@playwright/test";

const POST = "/blog/reading-code-and-shipping-fast";

test("blog index links to the post", async ({ page }) => {
  await page.goto("/blog");
  await page
    .getByRole("link", { name: /Software engineering is becoming a job of reading code/ })
    .click();
  await expect(page).toHaveURL(POST);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("reading code and shipping fast");
});

test("the post embeds a working explorer", async ({ page }) => {
  await page.goto(POST);
  const explorer = page.getByRole("figure", { name: /Interactive explorer/ });
  await explorer.scrollIntoViewIfNeeded();

  // Opens on the published headline figures
  await expect(explorer.getByText(/141 of 333 postings in view/)).toBeVisible();
  await expect(explorer.getByText("Lineage check passed", { exact: false })).toBeVisible();

  // Filter from the select
  await explorer.getByLabel("Role family").selectOption("Backend");
  await expect(explorer.getByText(/24 of 46 postings in view/)).toBeVisible();

  // Filter from a chart row, then reset
  await explorer.getByRole("button", { name: /Frontend \/ mobile/ }).click();
  await expect(explorer.getByText(/12 of 40 postings in view/)).toBeVisible();
  await explorer.getByRole("button", { name: "Reset filters" }).click();
  await expect(explorer.getByText(/141 of 333 postings in view/)).toBeVisible();
});
