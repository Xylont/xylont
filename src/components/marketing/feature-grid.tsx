import {
  Brain,
  Eye,
  Shield,
  Workflow,
  BarChart3,
  Zap,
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
    icon: Brain,
    title: "Agent Reasoning Visibility",
    description:
      "Trace every decision your AI agents make across multi-agent workflows.",
  },
  {
    icon: Eye,
    title: "Real-Time Observability",
    description:
      "Monitor agent interactions, token usage, and decision paths in real time.",
  },
  {
    icon: Shield,
    title: "Safety Guarantees",
    description:
      "Detect hallucinations, bias, and unsafe outputs before they reach users.",
  },
  {
    icon: Workflow,
    title: "Multi-Agent Orchestration",
    description:
      "Understand how agents collaborate, delegate, and resolve conflicts.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Measure accuracy, latency, and cost across every agent in your system.",
  },
  {
    icon: Zap,
    title: "Explainability Engine",
    description:
      "Generate human-readable explanations for any AI decision in milliseconds.",
  },
];

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold text-[var(--color-text-primary)]">
        Why Xylont?
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <Card key={feature.title} className="p-6">
            <CardContent className="p-0">
              <span
                className="mb-4 inline-flex rounded-lg p-2.5"
                style={{ backgroundColor: "var(--color-bg-secondary)" }}
              >
                <feature.icon
                  className="h-6 w-6"
                  style={{ color: "var(--color-accent)" }}
                  aria-hidden="true"
                />
              </span>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                {feature.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
