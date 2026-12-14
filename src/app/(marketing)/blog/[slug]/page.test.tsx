import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import PostPage, { generateMetadata, generateStaticParams } from "./page";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
}));

const slug = "reading-code-and-shipping-fast";
const params = Promise.resolve({ slug });

describe("PostPage", () => {
  it("prerenders one page per post", () => {
    expect(generateStaticParams()).toEqual([{ slug }]);
  });

  it("builds article metadata", async () => {
    const metadata = await generateMetadata({ params });
    expect(metadata.title).toMatch(/reading code and shipping fast/);
    expect(metadata.alternates?.canonical).toBe(`/blog/${slug}`);
    expect(await generateMetadata({ params: Promise.resolve({ slug: "nope" }) })).toEqual({});
  });

  it("renders the title, byline and source repository", async () => {
    render(await PostPage({ params }));
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Software engineering is becoming a job of reading code and shipping fast",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("11 December 2026")).toBeInTheDocument();
    expect(screen.getByText(/by Ameer Ogirimah/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Data and code on GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/Xylont/2026-Software-Engineering-Job-Analysis"
    );
  });

  it("renders the article body with its sections and tables", async () => {
    render(await PostPage({ params }));
    for (const name of ["What I analysed", "What the postings say", "Limits of the analysis", "References"]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
    expect(screen.getAllByRole("table")).toHaveLength(2);
  });

  it("embeds the interactive explorer between the findings and the research", async () => {
    render(await PostPage({ params }));
    const figure = screen.getByRole("figure");
    const before = screen.getByRole("heading", { level: 2, name: "Explore the data" });
    const after = screen.getByRole("heading", { level: 2, name: "What the industry research says" });
    expect(before.compareDocumentPosition(figure) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(figure.compareDocumentPosition(after) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("returns not found for an unknown slug", async () => {
    await expect(PostPage({ params: Promise.resolve({ slug: "nope" }) })).rejects.toThrow("NOT_FOUND");
  });
});
