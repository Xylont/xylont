import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { DashboardSidebar } from "./dashboard-sidebar";
import { NAV_LINKS } from "@/lib/constants";

// Mock usePathname to control active link state
const mockPathname = vi.fn(() => "/admin");

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname(),
}));

describe("DashboardSidebar", () => {
  const defaultUser = {
    name: "Alice Admin",
    email: "alice@xylont.com",
    role: "ADMIN",
  };

  it("renders the site name as a link to /admin", () => {
    render(<DashboardSidebar user={defaultUser} />);

    const link = screen.getByRole("link", { name: "Xylont" });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/admin");
  });

  it("renders all dashboard nav links from NAV_LINKS", () => {
    render(<DashboardSidebar user={defaultUser} />);

    for (const link of NAV_LINKS.dashboard) {
      expect(screen.getByText(link.label)).toBeInTheDocument();
    }
  });

  it("renders nav links with correct hrefs", () => {
    render(<DashboardSidebar user={defaultUser} />);

    for (const link of NAV_LINKS.dashboard) {
      const anchor = screen.getByRole("link", { name: link.label });
      expect(anchor).toHaveAttribute("href", link.href);
    }
  });

  it("highlights the active nav link based on current pathname", () => {
    mockPathname.mockReturnValue("/admin/waitlist");

    render(<DashboardSidebar user={defaultUser} />);

    // Active link should have accent background
    const activeLink = screen.getByRole("link", { name: "Waitlist" });
    expect(activeLink.className).toContain("bg-[var(--color-accent)]");
    expect(activeLink.className).toContain("text-white");

    // Inactive links should have muted text
    const inactiveLink = screen.getByRole("link", { name: "Admin Home" });
    expect(inactiveLink.className).toContain("text-[var(--color-text-muted)]");
  });

  it("displays user email in the header area", () => {
    render(<DashboardSidebar user={defaultUser} />);

    expect(screen.getByText("alice@xylont.com")).toBeInTheDocument();
  });

  it("renders null email gracefully", () => {
    const userNoEmail = { name: "Bob", email: null, role: "USER" };

    render(<DashboardSidebar user={userNoEmail} />);

    // The email <p> should still exist, just empty
    const siteLink = screen.getByRole("link", { name: "Xylont" });
    expect(siteLink).toBeInTheDocument();
  });

  it("renders as an aside element", () => {
    render(<DashboardSidebar user={defaultUser} />);

    const aside = document.querySelector("aside");
    expect(aside).toBeInTheDocument();
  });

  it("uses CSS custom properties for styling", () => {
    render(<DashboardSidebar user={defaultUser} />);

    const aside = document.querySelector("aside")!;
    expect(aside.className).toContain("border-[var(--color-border)]");
    expect(aside.className).toContain("bg-[var(--color-card-bg)]");
  });
});
