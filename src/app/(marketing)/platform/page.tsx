import Link from "next/link";
import { Eye, Brain, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const CAPABILITIES = [
  {
    icon: Eye,
    title: "Multi-Agent Observability",
    description:
      "Trace every interaction, monitor token usage, and visualise decision paths across your entire fleet of AI agents in real time.",
  },
  {
    icon: Brain,
    title: "Explainable AI Engine",
    description:
      "Generate human-readable explanations for any agent decision. Understand the why behind every output, not just the what.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Compliance",
    description:
      "Detect hallucinations, enforce guardrails, and maintain audit trails. Deploy AI with the confidence that your systems are safe and compliant.",
  },
];

export default function PlatformPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 space-y-12">
      <div>
        <h1 className="text-4xl font-bold text-[var(--color-text-primary)]">
          The Platform
        </h1>
        <p className="mt-4 text-lg text-[var(--color-text-muted)]">
          Xylont brings transparency to multi-agent AI systems. Explain,
          observe, and trust your AI agents at every layer of the stack.
        </p>
      </div>

      <div className="space-y-8">
        {CAPABILITIES.map((capability) => (
          <Card key={capability.title}>
            <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row">
              <span className="inline-flex rounded-lg p-3 bg-[var(--color-bg-secondary)] text-[var(--color-accent)] shrink-0">
                <capability.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
                  {capability.title}
                </h2>
                <p className="mt-2 text-[var(--color-text-muted)]">
                  {capability.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="py-12 text-center bg-[var(--color-bg-secondary)] rounded-2xl">
        <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
          Ready to see it in action?
        </h2>
        <p className="mt-3 text-[var(--color-text-muted)]">
          Join the waitlist for early access to the Xylont platform.
        </p>
        <div className="mt-6">
          <Link href="/waitlist">
            <Button size="lg">Join the Waitlist</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
