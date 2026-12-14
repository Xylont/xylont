import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { JobAnalysisExplorer } from "./job-analysis-explorer";

describe("JobAnalysisExplorer", () => {
  it("opens on the published headline: 141 of 333 postings ask for both", () => {
    render(<JobAnalysisExplorer />);
    const lead = screen.getByText(/postings in view \(/i);
    expect(lead.textContent).toContain("141 of 333");
    expect(lead.textContent).toContain("42%");
    expect(screen.getByText("$193K")).toBeInTheDocument();
  });

  it("renders the five panels", () => {
    render(<JobAnalysisExplorer />);
    for (const name of [
      "How the two requirements overlap",
      "Share asking for both, by role family",
      "Which wording appears most",
      "Skills that set these roles apart",
      "Listed pay by requirement",
    ]) {
      expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
    }
  });

  it("filters every figure when a role family is chosen from the select", async () => {
    const user = userEvent.setup();
    render(<JobAnalysisExplorer />);
    await user.selectOptions(screen.getByLabelText("Role family"), "Backend");
    expect(screen.getByText(/postings in view \(/i).textContent).toContain("24 of 46");
  });

  it("toggles a role filter from the chart rows", async () => {
    const user = userEvent.setup();
    render(<JobAnalysisExplorer />);
    const row = screen.getByRole("button", { name: /Frontend \/ mobile/ });
    await user.click(row);
    expect(row).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/postings in view \(/i).textContent).toContain("12 of 40");
    await user.click(row);
    expect(row).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText(/postings in view \(/i).textContent).toContain("141 of 333");
  });

  it("resets filters", async () => {
    const user = userEvent.setup();
    render(<JobAnalysisExplorer />);
    const reset = screen.getByRole("button", { name: "Reset filters" });
    expect(reset).toBeDisabled();
    await user.selectOptions(screen.getByLabelText("Seniority"), "Senior");
    expect(reset).toBeEnabled();
    await user.click(reset);
    expect(screen.getByLabelText("Seniority")).toHaveValue("");
  });

  it("says so when no postings match", async () => {
    const user = userEvent.setup();
    render(<JobAnalysisExplorer />);
    await user.selectOptions(screen.getByLabelText("Role family"), "Forward deployed");
    await user.selectOptions(screen.getByLabelText("Seniority"), "Junior");
    expect(screen.getAllByText("No postings match these filters.").length).toBeGreaterThan(1);
  });

  it("reports lineage and links to the repository", () => {
    render(<JobAnalysisExplorer />);
    const figure = screen.getByRole("figure");
    expect(within(figure).getByText(/Lineage check passed/)).toBeInTheDocument();
    expect(within(figure).getByRole("link", { name: "repository" })).toHaveAttribute(
      "href",
      "https://github.com/Xylont/2026-Software-Engineering-Job-Analysis"
    );
  });
});
