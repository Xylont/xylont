import { describe, it, expect } from "vitest";
import robots from "./robots";
import sitemap from "./sitemap";
import { metadata as homeMetadata } from "./(marketing)/page";

describe("sitemap", () => {
  it("lists the marketing pages and every blog post", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://www.xylont.com");
    for (const path of ["/products", "/platform", "/blog", "/partners", "/about", "/contact", "/waitlist"]) {
      expect(urls).toContain(`https://www.xylont.com${path}`);
    }
    expect(urls).toContain("https://www.xylont.com/blog/reading-code-and-shipping-fast");
  });
});

describe("robots", () => {
  it("allows crawling and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://www.xylont.com/sitemap.xml",
    });
  });
});

describe("homepage metadata", () => {
  it("uses the deployed www origin as its canonical URL", () => {
    expect(homeMetadata.alternates?.canonical).toBe("/");
  });
});
