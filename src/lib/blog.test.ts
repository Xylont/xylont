import { describe, it, expect } from "vitest";
import {
  POSTS,
  formatPostDate,
  getAllPosts,
  getPost,
  readPostBody,
  readingMinutes,
  splitBody,
} from "./blog";

describe("blog registry", () => {
  it("lists posts newest first", () => {
    const dates = getAllPosts().map((post) => post.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("finds a post by slug and returns undefined otherwise", () => {
    expect(getPost("reading-code-and-shipping-fast")?.author).toBe("Ameer Ogirimah");
    expect(getPost("missing")).toBeUndefined();
  });

  it("has a Markdown body for every registered post", () => {
    for (const post of POSTS) {
      expect(readPostBody(post.slug).length).toBeGreaterThan(500);
    }
  });
});

describe("splitBody", () => {
  it("splits Markdown around embed markers", () => {
    const blocks = splitBody("Intro\n\n[[job-analysis-explorer]]\n\nOutro\r\nmore");
    expect(blocks).toEqual([
      { type: "markdown", content: "Intro" },
      { type: "embed", name: "job-analysis-explorer" },
      { type: "markdown", content: "Outro\nmore" },
    ]);
  });

  it("returns one block when there is no marker", () => {
    expect(splitBody("Just text")).toEqual([{ type: "markdown", content: "Just text" }]);
  });

  it("places the explorer inside the published post", () => {
    const blocks = splitBody(readPostBody("reading-code-and-shipping-fast"));
    expect(blocks.filter((block) => block.type === "embed")).toEqual([
      { type: "embed", name: "job-analysis-explorer" },
    ]);
  });
});

describe("helpers", () => {
  it("estimates reading time with a one-minute floor", () => {
    expect(readingMinutes("word")).toBe(1);
    expect(readingMinutes(Array(660).fill("word").join(" "))).toBe(3);
  });

  it("formats dates in British style", () => {
    expect(formatPostDate("2026-12-11")).toBe("11 December 2026");
  });
});
