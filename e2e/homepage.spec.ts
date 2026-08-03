import { test, expect } from "@playwright/test";

test("homepage loads and displays all sections", async ({ page }) => {
  await page.goto("/");

  // HeroSection — tagline as main heading
  await expect(
    page.getByRole("heading", { level: 1 })
  ).toContainText("Explainable AI");

  // FeatureGrid — heading visible
  await expect(
    page.getByRole("heading", { level: 2, name: "Why Xylont?" })
  ).toBeVisible();

  // FeatureGrid — 6 feature cards (h3 headings)
  const featureHeadings = page.getByRole("heading", { level: 3 });
  await expect(featureHeadings).toHaveCount(6);

  // TrustSignals section
  await expect(page.getByText("Trusted by AI Teams")).toBeVisible();

  // Waitlist CTA section at the bottom
  await expect(
    page.getByText("Ready to Transform Your AI Observability?")
  ).toBeVisible();
});

test("homepage CTAs navigate correctly", async ({ page }) => {
  await page.goto("/");

  // Hero Join Waitlist CTA
  const waitlistLinks = page.getByRole("link", { name: "Join the Waitlist" });
  await expect(waitlistLinks.first()).toHaveAttribute("href", "/waitlist");

  // Hero Learn More CTA
  const learnMore = page.getByRole("link", { name: "Learn More" });
  await expect(learnMore).toHaveAttribute("href", "/platform");

  // Clicking Learn More navigates to /platform
  await learnMore.click();
  await expect(page).toHaveURL("/platform");
  await expect(
    page.getByRole("heading", { level: 1, name: "The Platform" })
  ).toBeVisible();
});
