import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PRODUCTS } from "@/content/products";
import { ChangePipeline } from "./change-pipeline";
import { CtaSection } from "./cta-section";
import { PageHeader } from "./page-header";
import { ProductList, StatusBadge } from "./product-list";
import { ResearchFindings } from "./research-findings";

describe("ChangePipeline", () => {
  it("renders the six steps as an ordered sequence", () => {
    render(<ChangePipeline />);
    const steps = screen.getAllByRole("listitem");
    expect(steps).toHaveLength(6);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Intent",
      "Plan",
      "Generate",
      "Validate",
      "Review",
      "Apply",
    ]);
    expect(screen.getByRole("list").tagName).toBe("OL");
  });
});

describe("ResearchFindings", () => {
  it("shows three sourced findings and links to the analysis", () => {
    render(<ResearchFindings />);
    for (const figure of ["42%", "67%", "70%"]) {
      expect(screen.getByText(figure)).toBeInTheDocument();
    }
    expect(screen.getByText("Xylont analysis of 333 postings, 2026")).toBeInTheDocument();
    expect(screen.getByText(/vendor-sponsored/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Read the analysis and explore the data" })
    ).toHaveAttribute("href", "/blog/reading-code-and-shipping-fast");
  });
});

describe("ProductList", () => {
  it("renders a card per product linking to its section", () => {
    render(<ProductList />);
    for (const product of PRODUCTS) {
      expect(screen.getByRole("link", { name: product.name })).toHaveAttribute(
        "href",
        `/products#${product.id}`
      );
    }
    expect(screen.getByRole("link", { name: "All products and roadmap" })).toHaveAttribute(
      "href",
      "/products"
    );
  });

  it("styles each status distinctly", () => {
    const { rerender } = render(<StatusBadge status="Planned" />);
    expect(screen.getByText("Planned").className).toContain("border-dashed");
    rerender(<StatusBadge status="Available" />);
    expect(screen.getByText("Available").className).toContain("--color-success");
    rerender(<StatusBadge status="In development" />);
    expect(screen.getByText("In development").className).toContain("--color-accent");
  });
});

describe("CtaSection", () => {
  it("uses default copy and links to waitlist and partners", () => {
    render(<CtaSection />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Be early to the first product" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Join the waitlist" })).toHaveAttribute("href", "/waitlist");
    expect(screen.getByRole("link", { name: "Partner with us" })).toHaveAttribute("href", "/partners");
  });

  it("accepts custom copy", () => {
    render(<CtaSection title="Custom title" lead="Custom lead" />);
    expect(screen.getByRole("heading", { level: 2, name: "Custom title" })).toBeInTheDocument();
    expect(screen.getByText("Custom lead")).toBeInTheDocument();
  });
});

describe("PageHeader", () => {
  it("renders title and lead, with optional children", () => {
    const { rerender } = render(<PageHeader title="Title" lead="Lead text" />);
    expect(screen.getByRole("heading", { level: 1, name: "Title" })).toBeInTheDocument();
    expect(screen.getByText("Lead text")).toBeInTheDocument();
    rerender(
      <PageHeader title="Title" lead="Lead text">
        <button>Action</button>
      </PageHeader>
    );
    expect(screen.getByRole("button", { name: "Action" })).toBeInTheDocument();
  });
});
