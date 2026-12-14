import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PostCard } from "./post-card";

const post = {
  slug: "a-post",
  title: "A post",
  date: "2026-12-11",
  author: "Ameer Ogirimah",
  summary: "Summary text.",
  tags: ["Research"],
};

describe("PostCard", () => {
  it("links the title to the post and shows its metadata", () => {
    render(<PostCard post={post} />);
    expect(screen.getByRole("link", { name: "A post" })).toHaveAttribute("href", "/blog/a-post");
    expect(screen.getByText("11 December 2026")).toHaveAttribute("datetime", "2026-12-11");
    expect(screen.getByText(/Ameer Ogirimah/)).toBeInTheDocument();
    expect(screen.getByText("Summary text.")).toBeInTheDocument();
    expect(screen.getByText("Research")).toBeInTheDocument();
  });
});
