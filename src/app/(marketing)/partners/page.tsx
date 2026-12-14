import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Cpu, GraduationCap, Landmark, type LucideIcon } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/marketing/page-header";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Work with Xylont as a design partner, research collaborator, regulated-sector pilot or technology partner.",
  alternates: { canonical: "/partners" },
};

interface Programme {
  id: string;
  icon: LucideIcon;
  title: string;
  who: string;
  together: string[];
}

const PROGRAMMES: Programme[] = [
  {
    id: "design-partners",
    icon: Building2,
    title: "Design partners",
    who: "Engineering teams with a real Python codebase and people who have to find their way around it.",
    together: [
      "Run the early environment on a repository of your own",
      "Tell us where the views help and where they mislead",
      "Shape which perspectives and edit operations come next",
    ],
  },
  {
    id: "research-partners",
    icon: GraduationCap,
    title: "Research partners",
    who: "Universities and labs working on program comprehension, human-computer interaction or explainable AI.",
    together: [
      "Design and run comprehension studies on real repositories",
      "Evaluate whether explanations are grounded in the code they cite",
      "Publish methods and data openly, as we do with our own analyses",
    ],
  },
  {
    id: "pilot-partners",
    icon: Landmark,
    title: "Regulated-sector pilots",
    who: "Organisations in finance, law and medicine that must account for what their software and AI systems do.",
    together: [
      "Define the audit trail and policy controls your setting requires",
      "Pilot explainability for agent workflows as that work begins",
      "Agree where code may and may not leave your environment",
    ],
  },
  {
    id: "technology-partners",
    icon: Cpu,
    title: "Technology partners",
    who: "Providers of language models, code intelligence, sandboxes and developer tooling.",
    together: [
      "Integrate behind stable adapters, so users keep the choice of provider",
      "Test isolation and privacy boundaries together",
      "Support further languages and toolchains",
    ],
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        title="Partners"
        lead="Xylont is at an early stage and has no partnerships to announce yet. We would rather show an empty wall than a borrowed logo. If the work below matters to you, this is a good time to shape it."
      >
        <Button asChild size="lg">
          <a href={`mailto:${SITE.email}?subject=Partnering%20with%20Xylont`}>
            Start a conversation
          </a>
        </Button>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
          Four ways to work with us
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {PROGRAMMES.map((programme) => (
            <Card key={programme.id}>
              <section id={programme.id} aria-labelledby={`${programme.id}-title`}>
                <CardContent className="p-6 sm:p-8">
                  <span className="mb-4 inline-flex rounded-lg bg-[var(--color-accent-soft)] p-2.5 text-[var(--color-accent)]">
                    <programme.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3
                    id={`${programme.id}-title`}
                    className="text-xl font-semibold text-[var(--color-text-primary)]"
                  >
                    {programme.title}
                  </h3>
                  <p className="mt-2 leading-7 text-[var(--color-text-muted)]">{programme.who}</p>
                  <p className="mt-5 text-sm font-medium text-[var(--color-text-primary)]">
                    What we would do together
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[var(--color-text-muted)] marker:text-[var(--color-border-strong)]">
                    {programme.together.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </section>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
              What partners can expect
            </h2>
            <ul className="mt-6 space-y-4 leading-7 text-[var(--color-text-muted)]">
              <li>
                <span className="font-medium text-[var(--color-text-primary)]">Candour about maturity. </span>
                We say what works, what is being built and what is only planned.
              </li>
              <li>
                <span className="font-medium text-[var(--color-text-primary)]">Your code stays yours. </span>
                We agree up front what is read, what is sent to a model and what is kept.
              </li>
              <li>
                <span className="font-medium text-[var(--color-text-primary)]">Direct contact. </span>
                You talk to the person building the product.
              </li>
            </ul>
          </div>
          <div className="self-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-card-bg)] p-6 shadow-[var(--color-card-shadow)] sm:p-8">
            <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
              Tell us what you are working on
            </h2>
            <p className="mt-3 leading-7 text-[var(--color-text-muted)]">
              A few lines on your codebase or research question is enough to start.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/contact">Contact us</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/waitlist">Join the waitlist instead</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
