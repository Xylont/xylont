import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FINDINGS = [
  {
    figure: "42%",
    statement:
      "of software-engineering job adverts ask for both: understand existing code, and deploy quickly.",
    source: "Xylont analysis of 333 postings, 2026",
  },
  {
    figure: "67%",
    statement:
      "of developers spend more time reviewing AI-generated code than they did a year ago.",
    source: "BairesDev Dev Barometer, Q3 2026",
  },
  {
    figure: "70%",
    statement: "of engineers do not fully understand the AI-generated code they approve.",
    source: "LeadDev AI Code Review Report 2026 (vendor-sponsored)",
  },
] as const;

export function ResearchFindings() {
  return (
    <section className="bg-[var(--color-bg-secondary)]">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
          Why we are starting with software
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
          The job has moved from writing code to understanding it. When generation is
          cheap, the scarce skill is knowing a system well enough to tell whether a change
          is right. We counted what employers ask for, and compared it with this
          year&apos;s industry research.
        </p>
        <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {FINDINGS.map((finding) => (
            <div key={finding.figure} className="border-t-2 border-[var(--color-text-primary)] pt-5">
              <dt className="text-5xl font-semibold tracking-tight tabular-nums text-[var(--color-text-primary)]">
                {finding.figure}
              </dt>
              <dd className="mt-3 text-base leading-7 text-[var(--color-text-primary)]">
                {finding.statement}
              </dd>
              <dd className="mt-2 text-sm text-[var(--color-text-muted)]">{finding.source}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10">
          <Link
            href="/blog/reading-code-and-shipping-fast"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--color-accent)] hover:underline"
          >
            Read the analysis and explore the data
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
