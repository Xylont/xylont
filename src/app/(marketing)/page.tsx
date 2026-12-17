import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { HeroSection } from "@/components/marketing/hero-section";
import { ObservabilityPrinciples } from "@/components/marketing/observability-principles";
import { ResearchFindings } from "@/components/marketing/research-findings";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { ChangePipeline } from "@/components/marketing/change-pipeline";
import { ProductList } from "@/components/marketing/product-list";
import { CtaSection } from "@/components/marketing/cta-section";
import { PostCard } from "@/components/blog/post-card";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const [latest] = getAllPosts();

  return (
    <>
      <HeroSection />
      <ObservabilityPrinciples />
      <ResearchFindings />
      <FeatureGrid />
      <div className="border-y border-[var(--color-border)]">
        <ChangePipeline />
      </div>
      <ProductList />
      <section className="bg-[var(--color-bg-secondary)]">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
              From the blog
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--color-accent)] hover:underline"
            >
              All posts
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8">
            <PostCard post={latest} />
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
