import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PlatformPage from "./page";

describe("PlatformPage", () => {
  it("renders the main heading", () => {
    render(<PlatformPage />);
    expect(screen.getByRole("heading", { level: 1, name: "How it works" })).toBeInTheDocument();
  });

  it("explains levels, the change path, provenance and safeguards", () => {
    render(<PlatformPage />);
    for (const name of [
      "Levels set the grain. Perspectives set what you see.",
      "In the first product, every change takes the same path",
      "Every fact carries its origin",
      "Designed to be trusted with your code",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
  });

  it("lists the four levels and six origins of a fact in tables", () => {
    render(<PlatformPage />);
    const [levels, provenance] = screen.getAllByRole("table");
    expect(levels.querySelectorAll("tbody tr")).toHaveLength(4);
    expect(provenance.querySelectorAll("tbody tr")).toHaveLength(6);
    expect(screen.getByText("A hypothesis until you confirm it")).toBeInTheDocument();
  });

  it("marks the inferred level differently from parsed ones", () => {
    render(<PlatformPage />);
    expect(screen.getByText("Inferred or authored by you").className).toContain("border-dashed");
    expect(screen.getAllByText("Parsed from source")[0].className).toContain("border-solid");
  });

  it("renders six safeguards and a waitlist call to action", () => {
    render(<PlatformPage />);
    expect(screen.getByRole("heading", { level: 3, name: "Sandboxed execution" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "An audit log" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Join the waitlist" })).toHaveAttribute("href", "/waitlist");
  });
});
