import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, GitBranch } from "lucide-react";
import { SITE } from "@/lib/constants";
import {
  formatPostDate,
  getAllPosts,
  getPost,
  readPostBody,
  readingMinutes,
  splitBody,
} from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { Markdown } from "@/components/blog/markdown";
import { JobAnalysisExplorer } from "@/components/blog/job-analysis-explorer";
import { CtaSection } from "@/components/marketing/cta-section";

/** Interactive components a post can embed with a [[name]] line. */
const EMBEDS: Record<string, React.ComponentType> = {
  "job-analysis-explorer": JobAnalysisExplorer,
};

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    authors: [{ name: post.author }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const body = readPostBody(post.slug);
  const blocks = splitBody(body);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
  };

  return (
    <>
      <article className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All posts
          </Link>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 text-sm text-[var(--color-text-muted)]">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>, by {post.author}.{" "}
            {readingMinutes(body)} minute read.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
            {post.repository && (
              <a
                href={post.repository}
                className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] hover:underline"
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
                Data and code on GitHub
              </a>
            )}
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--color-border)] pt-2">
          {blocks.map((block, index) => {
            if (block.type === "markdown") {
              return (
                <div key={index} className="mx-auto max-w-3xl">
                  <Markdown content={block.content} />
                </div>
              );
            }
            const Embed = EMBEDS[block.name];
            return Embed ? (
              <div key={index} className="mx-auto max-w-5xl">
                <Embed />
              </div>
            ) : null;
          })}
        </div>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <CtaSection
        title="Comprehension is the bottleneck. We are building for it."
        lead="Xylont lets you move through a codebase by level of abstraction and review every change as a source diff. Early access opens with Python repositories."
      />
    </>
  );
}
