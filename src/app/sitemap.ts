import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { getAllPosts } from "@/lib/blog";

const PAGES = ["", "/products", "/platform", "/blog", "/partners", "/about", "/contact", "/waitlist"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({ url: `${SITE.url}${path}` })),
    ...getAllPosts().map((post) => ({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
