import { BadgeCheck, Layers, Sparkles, type LucideIcon } from "lucide-react";

const PRINCIPLES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Layers,
    title: "Observe the whole system",
    text: "One model, viewed at any level, from overall topology down to a single artefact. You keep your place as you move between them.",
  },
  {
    icon: Sparkles,
    title: "Explain with AI, grounded in evidence",
    text: "AI proposes structure and explanations. Each one is tied to what it rests on, and marked as inference until a person confirms it.",
  },
  {
    icon: BadgeCheck,
    title: "Fit for professional use",
    text: "Changes are reviewed before they apply, decisions are recorded, and you control what leaves your environment.",
  },
];

export function ObservabilityPrinciples() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
        Explainable by construction
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
        A dashboard tells you that something happened. A Xylont system is built to tell you
        what the system is, why it behaved as it did, and how far to trust the answer.
        Every product we plan rests on the same three foundations.
      </p>
      <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
        {PRINCIPLES.map((principle) => (
          <div key={principle.title}>
            <dt className="flex items-center gap-3 text-lg font-semibold text-[var(--color-text-primary)]">
              <principle.icon className="h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
              {principle.title}
            </dt>
            <dd className="mt-3 leading-7 text-[var(--color-text-muted)]">{principle.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
