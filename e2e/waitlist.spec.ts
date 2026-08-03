import { test, expect } from "@playwright/test";

test("waitlist page renders form and supporting content", async ({ page }) => {
  await page.goto("/waitlist");

  // Page heading
  await expect(
    page.getByRole("heading", { level: 1, name: "Join the Waitlist" })
  ).toBeVisible();

  // Form fields (scoped to the main content — avoid header overlap)
  const main = page.getByRole("main");
  await expect(main.getByLabel("Name")).toBeVisible();
  await expect(main.getByLabel("Email")).toBeVisible();
  await expect(main.getByLabel(/Company/i)).toBeVisible();

  // Submit button — use .last() to get the form button (not the header button)
  await expect(
    main.getByRole("button", { name: "Join Waitlist" })
  ).toBeVisible();

  // Supporting content
  await expect(page.getByText(/early access/i).first()).toBeVisible();
  await expect(page.getByText(/privacy/i)).toBeVisible();
  await expect(page.getByText(/no spam/i)).toBeVisible();
});

test("waitlist form submission shows success", async ({ page }) => {
  // Intercept the API call
  await page.route("/api/waitlist", async (route) => {
    const body = route.request().postDataJSON();
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({
        message: "Added to waitlist",
        id: "e2e-test-id",
        email: body.email,
      }),
    });
  });

  await page.goto("/waitlist");

  const main = page.getByRole("main");
  await main.getByLabel("Name").fill("E2E Test User");
  await main.getByLabel("Email").fill("e2e@example.com");
  await main.getByRole("button", { name: "Join Waitlist" }).click();

  // Should show success message
  await expect(
    main.getByText("You are on the list! We will be in touch.")
  ).toBeVisible();
});
