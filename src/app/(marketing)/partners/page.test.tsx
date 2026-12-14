import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PartnersPage from "./page";

describe("PartnersPage", () => {
  it("renders the main heading", () => {
    render(<PartnersPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Partners" })).toBeInTheDocument();
  });

  it("says plainly that there are no partnerships to announce yet", () => {
    render(<PartnersPage />);
    expect(screen.getByText(/no partnerships to announce yet/i)).toBeInTheDocument();
  });

  it("offers four ways to work together, each with an anchor", () => {
    render(<PartnersPage />);
    for (const [id, name] of [
      ["design-partners", "Design partners"],
      ["research-partners", "Research partners"],
      ["pilot-partners", "Regulated-sector pilots"],
      ["technology-partners", "Technology partners"],
    ]) {
      expect(document.getElementById(id)).not.toBeNull();
      expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
    }
  });

  it("gives ways to get in touch", () => {
    render(<PartnersPage />);
    expect(screen.getByRole("link", { name: "Start a conversation" }).getAttribute("href")).toMatch(
      /^mailto:info@xylont\.com/
    );
    expect(screen.getByRole("link", { name: "Contact us" })).toHaveAttribute("href", "/contact");
  });
});
