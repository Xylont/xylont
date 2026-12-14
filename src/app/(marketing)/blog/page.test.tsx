import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { getAllPosts } from "@/lib/blog";
import BlogIndexPage from "./page";

describe("BlogIndexPage", () => {
  it("renders the main heading", () => {
    render(<BlogIndexPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Blog" })).toBeInTheDocument();
  });

  it("lists every post with a link", () => {
    render(<BlogIndexPage />);
    for (const post of getAllPosts()) {
      expect(screen.getByRole("link", { name: post.title })).toHaveAttribute(
        "href",
        `/blog/${post.slug}`
      );
    }
  });
});
