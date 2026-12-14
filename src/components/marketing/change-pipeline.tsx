const STEPS = [
  {
    name: "Intent",
    detail: "A gesture on the canvas or a request in plain language, bound to a named entity.",
  },
  {
    name: "Plan",
    detail: "Typed operations, the entities and files affected, and the assumptions made.",
  },
  {
    name: "Generate",
    detail: "A deterministic refactoring where one exists. Otherwise a model proposes a scoped edit.",
  },
  {
    name: "Validate",
    detail: "The change must apply cleanly, parse, lint and type-check. Tests run in a sandbox.",
  },
  {
    name: "Review",
    detail: "You see the source diff beside the affected entities, then apply, amend or reject.",
  },
  {
    name: "Apply",
    detail: "Written to your working tree with a recovery point. The views refresh from source.",
  },
] as const;

export function ChangePipeline() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
        In the first product, every change takes the same path
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
        Drawn, typed or generated, a change is a transaction. A model&apos;s output is a
        proposal: it never writes to your repository directly.
      </p>
      <ol className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.name} className="flex gap-4">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[var(--color-accent)] font-mono text-sm font-medium text-[var(--color-accent)]"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                {step.name}
              </h3>
              <p className="mt-1 text-sm leading-6 text-[var(--color-text-muted)]">
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
