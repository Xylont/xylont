import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { PageHeader } from "@/components/marketing/page-header";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Xylont is a Cambridge company building professional, AI-powered explainable observability systems. The first product is a visual software engineering environment.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "Evidence before assertion",
    text: "Anything we show should be traceable to where it came from. That holds for a dependency edge in the product and for a percentage in a blog post.",
  },
  {
    title: "A guess is labelled as a guess",
    text: "Models are useful at proposing structure and explanations. They are hypotheses until a person confirms them, and they should look like it.",
  },
  {
    title: "People decide",
    text: "A change is a proposal until someone has reviewed it. Automation should make the review faster and better informed, not optional.",
  },
  {
    title: "Honest about what exists",
    text: "We separate what is available, what is in development and what is planned, on this site and in conversation.",
  },
] as const;

const FACTS = [
  { term: "Company", detail: SITE.legalName },
  { term: "Based in", detail: SITE.location },
  { term: "Stage", detail: "Founder-led, building the MVP of the first product" },
  { term: "Focus", detail: "AI-powered explainable observability systems" },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Xylont"
        lead="We build professional, AI-powered observability systems that explain what a complex system is doing, and why, in a way you can check."
      />

      <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
              Our mission
            </h2>
            <p className="mt-4 text-lg leading-8 text-[var(--color-text-muted)]">
              To let people understand the systems they are responsible for well enough to
              change them with confidence, however complex they are and however much of
              them was produced by a machine.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
              Why software first
            </h2>
            <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
              Code generation has become cheap. Understanding has not. Engineers spend more
              of their week reviewing and debugging code they did not write, and employers
              have noticed: in our analysis of 2026 job postings, four in ten
              software-engineering adverts ask for the ability to understand existing code
              and to ship quickly, together.
            </p>
            <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
              The tools have not caught up. Editors are built around writing the next line.
              Xylont starts from the other end: a model of the whole system that you can
              move through by level, with every change reviewed as a diff and every fact
              tied to its evidence.{" "}
              <Link
                href="/blog/reading-code-and-shipping-fast"
                className="text-[var(--color-accent)] underline underline-offset-4"
              >
                Read the analysis
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
              Where we are going
            </h2>
            <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
              The visual software engineering environment is our first planned product,
              and its MVP is what we are building now. Code comes first because it has
              ground truth: a parser can tell you what is there. The same discipline,
              keeping observed fact apart from inference and recording who decided what,
              carries over to other systems that need explaining, including multi-agent AI
              in finance, law and medicine. Each later product builds on what this one
              proves.
            </p>
          </section>
        </div>

        <aside className="self-start rounded-2xl border border-[var(--color-border)] bg-[var(--color-card-bg)] p-6 shadow-[var(--color-card-shadow)]">
          <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">At a glance</h2>
          <dl className="mt-4 space-y-4 text-sm">
            {FACTS.map((fact) => (
              <div key={fact.term}>
                <dt className="text-[var(--color-text-muted)]">{fact.term}</dt>
                <dd className="mt-0.5 font-medium text-[var(--color-text-primary)]">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
            What we hold ourselves to
          </h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title} className="border-t border-[var(--color-border-strong)] pt-5">
                <dt className="text-lg font-semibold text-[var(--color-text-primary)]">
                  {principle.title}
                </dt>
                <dd className="mt-2 leading-7 text-[var(--color-text-muted)]">{principle.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
