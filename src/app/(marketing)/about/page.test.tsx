import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutPage from "./page";

describe("AboutPage", () => {
  it("renders the main heading", () => {
    render(<AboutPage />);
    expect(screen.getByRole("heading", { level: 1, name: "About Xylont" })).toBeInTheDocument();
  });

  it("covers mission, timing, direction and principles", () => {
    render(<AboutPage />);
    for (const name of ["Our mission", "Why software first", "Where we are going", "What we hold ourselves to"]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
  });

  it("states the company facts, including Cambridge", () => {
    render(<AboutPage />);
    expect(screen.getByText("Xylont Ltd.")).toBeInTheDocument();
    expect(screen.getByText("Cambridge, United Kingdom")).toBeInTheDocument();
  });

  it("has no team or staff section", () => {
    render(<AboutPage />);
    expect(screen.queryByRole("heading", { name: /team|staff|employees/i })).not.toBeInTheDocument();
  });

  it("links to the research behind the claim it makes", () => {
    render(<AboutPage />);
    expect(screen.getByRole("link", { name: "Read the analysis" })).toHaveAttribute(
      "href",
      "/blog/reading-code-and-shipping-fast"
    );
  });
});
