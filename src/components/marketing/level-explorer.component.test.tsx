import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LevelExplorer } from "./level-explorer";

const level = (name: string) => screen.getByRole("button", { name });

describe("LevelExplorer", () => {
  it("opens at system level with Billing on the selected path", () => {
    render(<LevelExplorer />);
    expect(level("System")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /Billing/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /Checkout/ })).toHaveAttribute("aria-pressed", "false");
  });

  it("keeps the selected entity while moving between levels", async () => {
    const user = userEvent.setup();
    render(<LevelExplorer />);
    const id = "function:billing.invoice.Invoice.total";
    expect(screen.getByText(id)).toBeInTheDocument();
    await user.click(level("Modules"));
    expect(screen.getByRole("button", { name: /billing\.invoice/ })).toHaveAttribute("aria-pressed", "true");
    await user.click(level("Functions"));
    expect(screen.getByRole("button", { name: /Invoice\.total\(\)/ })).toHaveAttribute("aria-pressed", "true");
    await user.click(level("Source"));
    expect(screen.getByText("billing/invoice.py")).toBeInTheDocument();
    expect(document.querySelectorAll("[data-highlight]")).toHaveLength(4);
    expect(screen.getByText(id)).toBeInTheDocument();
  });

  it("drills down when a node with deeper content is selected", async () => {
    const user = userEvent.setup();
    render(<LevelExplorer />);
    await user.click(screen.getByRole("button", { name: /Billing/ }));
    expect(level("Modules")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("component:billing")).toBeInTheDocument();
  });

  it("selects a leaf without changing level, and says so when nothing is deeper", async () => {
    const user = userEvent.setup();
    render(<LevelExplorer />);
    await user.click(screen.getByRole("button", { name: /Catalogue/ }));
    expect(level("System")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("component:catalogue")).toBeInTheDocument();
    await user.click(level("Modules"));
    expect(screen.getByText(/Nothing deeper to show for Catalogue/)).toBeInTheDocument();
    await user.click(level("Source"));
    expect(screen.getByText(/Nothing deeper to show/)).toBeInTheDocument();
  });

  it("marks inferred groupings differently from parsed entities", async () => {
    const user = userEvent.setup();
    render(<LevelExplorer />);
    expect(screen.getByRole("button", { name: /Billing/ }).className).toContain("border-dashed");
    await user.click(level("Modules"));
    expect(screen.getByRole("button", { name: /billing\.tax/ }).className).toContain("border-solid");
    expect(screen.getByText("Illustration, not a screenshot")).toBeInTheDocument();
  });
});
