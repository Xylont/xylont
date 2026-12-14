import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ObservabilityPrinciples } from "./observability-principles";

describe("ObservabilityPrinciples", () => {
  it("states the company-level idea and its three foundations", () => {
    render(<ObservabilityPrinciples />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Explainable by construction" })
    ).toBeInTheDocument();
    for (const term of [
      "Observe the whole system",
      "Explain with AI, grounded in evidence",
      "Fit for professional use",
    ]) {
      expect(screen.getByText(term)).toBeInTheDocument();
    }
    expect(screen.getByText(/Every product we plan/)).toBeInTheDocument();
  });
});
