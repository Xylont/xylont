import type { Metadata } from "next";
import { Eye, FileKey, Lock, Laptop, ScrollText, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/marketing/page-header";
import { ChangePipeline } from "@/components/marketing/change-pipeline";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How Xylont's first product is designed: one model of your codebase, many synchronised views, and a single reviewed path for every change.",
  alternates: { canonical: "/platform" },
};

const LEVELS = [
  { tier: "System topology", level: "Capability, component", evidence: "Inferred or authored by you", inferred: true },
  { tier: "Module logic", level: "Package, module", evidence: "Parsed from source", inferred: false },
  { tier: "Module logic", level: "Class, function", evidence: "Parsed from source", inferred: false },
  { tier: "Concrete artefact", level: "Source range", evidence: "The source itself", inferred: false },
] as const;

const PROVENANCE = [
  { origin: "Source syntax", trust: "Strong for existence and location" },
  { origin: "Compiler or language server", trust: "Strong within the tool's coverage" },
  { origin: "Static analysis", trust: "Backed by evidence, possibly incomplete" },
  { origin: "Runtime observation", trust: "True for the run that was observed" },
  { origin: "Stated by you", trust: "Authoritative as a modelling decision" },
  { origin: "Inferred by a model", trust: "A hypothesis until you confirm it" },
] as const;

const SAFEGUARDS = [
  {
    icon: Laptop,
    title: "A desktop application",
    description:
      "Your source files and Git history stay where they are and remain the source of truth. The index Xylont builds can be deleted and rebuilt at any time.",
  },
  {
    icon: Eye,
    title: "You see what a model sees",
    description:
      "Before the first model request for a project, Xylont shows what will be sent. Ignored files and secret patterns are excluded.",
  },
  {
    icon: ShieldCheck,
    title: "Proposals, never direct writes",
    description:
      "Model output is a proposal that goes through validation and your review. Repository text is treated as evidence, not as instructions.",
  },
  {
    icon: Lock,
    title: "Sandboxed execution",
    description:
      "Project and generated code runs only inside an isolated job with resource limits and no network by default. Until that is in place, validation is static only.",
  },
  {
    icon: FileKey,
    title: "Approval for risky operations",
    description:
      "Destructive operations, dependency changes, network access and changes that span many files need explicit approval.",
  },
  {
    icon: ScrollText,
    title: "An audit log",
    description:
      "Model and version, the files and ranges supplied, the plan, the edits, validation results and your decision are recorded.",
  },
] as const;

const TABLE = "w-full border-collapse text-left text-sm";
const TH = "px-4 py-3 font-medium text-[var(--color-text-muted)]";
const TD = "border-t border-[var(--color-border)] px-4 py-3 text-[var(--color-text-primary)]";

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        title="How it works"
        lead="Every Xylont system rests on the same three ideas: one model of the thing being observed, views that stay in step, and evidence behind every claim. This page shows how they are designed into our first product, the visual software engineering environment."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            Levels set the grain. Perspectives set what you see.
          </h2>
          <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
            The two are independent. Pick a level, from system topology down to a range of
            source lines, and a perspective: hierarchy, dependencies, source or change. Call
            and data flow, execution and sequence perspectives follow.
          </p>
          <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
            Moving between them is a query, not a redraw. The entity you selected is the
            anchor. Where no mapping exists, Xylont says so and does not quietly select
            something else.
          </p>
        </div>
        <div className="self-start overflow-x-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-card-bg)] shadow-[var(--color-card-shadow)]">
          <table className={TABLE}>
            <caption className="sr-only">Levels of abstraction and the evidence behind each</caption>
            <thead className="bg-[var(--color-bg-secondary)]">
              <tr>
                <th scope="col" className={TH}>Tier</th>
                <th scope="col" className={TH}>Level</th>
                <th scope="col" className={TH}>Evidence</th>
              </tr>
            </thead>
            <tbody>
              {LEVELS.map((row) => (
                <tr key={row.level}>
                  <td className={TD}>{row.tier}</td>
                  <td className={TD}>{row.level}</td>
                  <td className={TD}>
                    <span
                      className={
                        row.inferred
                          ? "rounded border-[1.5px] border-dashed border-[var(--color-inferred)] px-2 py-0.5 text-[var(--color-inferred)]"
                          : "rounded border-[1.5px] border-solid border-[var(--color-border-strong)] px-2 py-0.5"
                      }
                    >
                      {row.evidence}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="border-y border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <ChangePipeline />
      </div>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            Every fact carries its origin
          </h2>
          <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
            An explanation is only useful if you know how far to trust it. Each thing Xylont
            shows records where it came from, and the views draw the difference: a parsed
            dependency does not look like a model&apos;s guess.
          </p>
        </div>
        <div className="self-start overflow-x-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-card-bg)] shadow-[var(--color-card-shadow)]">
          <table className={TABLE}>
            <caption className="sr-only">Where facts come from and how far to trust them</caption>
            <thead className="bg-[var(--color-bg-secondary)]">
              <tr>
                <th scope="col" className={TH}>Origin</th>
                <th scope="col" className={TH}>How far to trust it</th>
              </tr>
            </thead>
            <tbody>
              {PROVENANCE.map((row) => (
                <tr key={row.origin}>
                  <td className={`${TD} font-medium`}>{row.origin}</td>
                  <td className={TD}>{row.trust}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            Designed to be trusted with your code
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {SAFEGUARDS.map((item) => (
              <Card key={item.title}>
                <CardContent>
                  <span className="mb-4 inline-flex rounded-lg bg-[var(--color-accent-soft)] p-2.5 text-[var(--color-accent)]">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-sm leading-6 text-[var(--color-text-muted)]">
            Languages: Python first. TypeScript and JavaScript, then C, C++ and Rust, are
            planned, each added through its own adapter with real toolchains for running,
            linting and debugging.
          </p>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
