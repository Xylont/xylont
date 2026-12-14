import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "./page";

describe("HomePage", () => {
  it("leads with the positioning headline", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Observability that explains itself." })
    ).toBeInTheDocument();
  });

  it("renders each section in order", () => {
    render(<HomePage />);
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual([
      "Explainable by construction",
      "Why we are starting with software",
      "The first product: a visual software engineering environment",
      "In the first product, every change takes the same path",
      "Products",
      "From the blog",
      "Be early to the first product",
    ]);
  });

  it("features the latest blog post", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("link", {
        name: "Software engineering is becoming a job of reading code and shipping fast",
      })
    ).toHaveAttribute("href", "/blog/reading-code-and-shipping-fast");
  });

  it("links to the waitlist from the hero and the closing section", () => {
    render(<HomePage />);
    const links = screen.getAllByRole("link", { name: "Join the waitlist" });
    expect(links).toHaveLength(2);
    links.forEach((link) => expect(link).toHaveAttribute("href", "/waitlist"));
  });

  it("does not present a team or staff section", () => {
    render(<HomePage />);
    expect(screen.queryByRole("heading", { name: /team|staff|people/i })).not.toBeInTheDocument();
  });
});
