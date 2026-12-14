import { readFileSync } from "node:fs";
import path from "node:path";

export interface BlogPost {
  slug: string;
  title: string;
  /** ISO date, e.g. 2026-12-11 */
  date: string;
  author: string;
  summary: string;
  tags: string[];
  /** Source repository for the analysis behind the post, if any. */
  repository?: string;
}

/**
 * The post registry. To publish a post: add an entry here and a Markdown file
 * with the same slug in src/content/blog/. Newest first.
 */
export const POSTS = [
  {
    slug: "reading-code-and-shipping-fast",
    title: "Software engineering is becoming a job of reading code and shipping fast",
    date: "2026-12-11",
    author: "Ameer Ogirimah",
    summary:
      "Four in ten software-engineering job adverts ask for the same pair of abilities: understand code that already exists, and get changes into production quickly. An analysis of 333 postings, set against this year's industry research.",
    tags: ["Research", "Hiring", "AI-assisted development"],
    repository: "https://github.com/Xylont/2026-Software-Engineering-Job-Analysis",
  },
] as const satisfies readonly BlogPost[];

/** Marker a post can put on its own line to embed an interactive component. */
export const EMBED_PATTERN = /^\[\[([a-z0-9-]+)\]\]$/;

export type BodyBlock =
  | { type: "markdown"; content: string }
  | { type: "embed"; name: string };

export function getAllPosts(): readonly BlogPost[] {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function readPostBody(slug: string): string {
  const file = path.join(process.cwd(), "src", "content", "blog", `${slug}.md`);
  return readFileSync(file, "utf8");
}

/** Split a post body into Markdown and embed blocks, in order. */
export function splitBody(body: string): BodyBlock[] {
  const blocks: BodyBlock[] = [];
  let buffer: string[] = [];
  const flush = () => {
    const content = buffer.join("\n").trim();
    if (content) blocks.push({ type: "markdown", content });
    buffer = [];
  };
  for (const line of body.replace(/\r\n/g, "\n").split("\n")) {
    const match = EMBED_PATTERN.exec(line.trim());
    if (match) {
      flush();
      blocks.push({ type: "embed", name: match[1] });
    } else {
      buffer.push(line);
    }
  }
  flush();
  return blocks;
}

export function readingMinutes(body: string): number {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
