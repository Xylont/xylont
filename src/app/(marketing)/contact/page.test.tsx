import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ContactPage from "./page";

describe("ContactPage", () => {
  it("renders the main heading", () => {
    render(<ContactPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Contact us" })).toBeInTheDocument();
  });

  it("renders the ContactForm", () => {
    render(<ContactPage />);
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("renders the location", () => {
    render(<ContactPage />);
    expect(screen.getByText("Cambridge, United Kingdom")).toBeInTheDocument();
  });

  it("renders the contact email as a mail link", () => {
    render(<ContactPage />);
    expect(screen.getByRole("link", { name: "info@xylont.com" })).toHaveAttribute(
      "href",
      "mailto:info@xylont.com"
    );
  });
});
