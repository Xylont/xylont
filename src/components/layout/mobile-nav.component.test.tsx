import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MobileNav } from "./mobile-nav";

const links = [
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
];

describe("MobileNav", () => {
  it("is closed by default", () => {
    render(<MobileNav links={links} />);
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("opens to show the links plus contact, and closes again", async () => {
    const user = userEvent.setup();
    render(<MobileNav links={links} />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Products" })).toHaveAttribute("href", "/products");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("closes when a link is followed", async () => {
    const user = userEvent.setup();
    render(<MobileNav links={links} />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.click(screen.getByRole("link", { name: "Blog" }));
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });
});
