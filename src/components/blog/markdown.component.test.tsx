import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Markdown } from "./markdown";

describe("Markdown", () => {
  it("renders headings with anchor ids", () => {
    render(<Markdown content={"## What I analysed\n\n### Gartner: the job"} />);
    expect(screen.getByRole("heading", { level: 2, name: "What I analysed" })).toHaveAttribute(
      "id",
      "what-i-analysed"
    );
    expect(screen.getByRole("heading", { level: 3 })).toHaveAttribute("id", "gartner-the-job");
  });

  it("opens external links in a new tab and keeps internal links in place", () => {
    render(<Markdown content={"[out](https://example.com) and [in](/blog)"} />);
    const external = screen.getByRole("link", { name: "out" });
    expect(external).toHaveAttribute("target", "_blank");
    expect(external).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByRole("link", { name: "in" })).not.toHaveAttribute("target");
  });

  it("renders GitHub-flavoured tables, lists, emphasis and code", () => {
    render(
      <Markdown
        content={"| A | B |\n| --- | --- |\n| 1 | 2 |\n\n- **bold** item\n\n1. first\n\n`code`"}
      />
    );
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "A" })).toBeInTheDocument();
    expect(screen.getByText("bold").tagName).toBe("STRONG");
    expect(screen.getByText("first")).toBeInTheDocument();
    expect(screen.getByText("code").tagName).toBe("CODE");
  });
});
