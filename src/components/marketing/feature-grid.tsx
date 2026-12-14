import {
  FileDiff,
  Layers,
  PenLine,
  ScanSearch,
  ScrollText,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: Layers,
    title: "Navigate by level",
    description:
      "Move from system topology to modules, functions and source, and back. The entity you selected stays selected.",
  },
  {
    icon: Waypoints,
    title: "Switch perspective",
    description:
      "Hierarchy, dependency, source and change views are projections of one model, so they cannot disagree with each other.",
  },
  {
    icon: PenLine,
    title: "Change it where you see it",
    description:
      "Rename, move or regroup on the canvas, or ask in plain language. Each request becomes a planned change scoped to named entities.",
  },
  {
    icon: FileDiff,
    title: "Review everything as a diff",
    description:
      "Nothing writes to your repository without review, whether a person or a model proposed it. Source files and Git stay the source of truth.",
  },
  {
    icon: ScanSearch,
    title: "See where each fact comes from",
    description:
      "Parsed, analysed, observed at runtime, stated by you or inferred by a model: each is marked, so a guess never passes for evidence.",
  },
  {
    icon: ScrollText,
    title: "Keep the record",
    description:
      "What the model was shown, what it proposed and what you decided are logged from the first release.",
  },
];

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
        The first product: a visual software engineering environment
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
        Our MVP brings explainable observability to codebases. Editors are designed around
        the line you are typing. This is designed around the question you are asking: what
        is this, what depends on it, and what happens if it changes.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {FEATURES.map((feature) => (
          <Card key={feature.title}>
            <CardContent>
              <span className="mb-4 inline-flex rounded-lg bg-[var(--color-accent-soft)] p-2.5 text-[var(--color-accent)]">
                <feature.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">
                {feature.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
