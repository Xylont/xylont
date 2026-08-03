import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 space-y-12">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)]">
        About Xylont
      </h1>

      <section>
        <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
          Our Mission
        </h2>
        <p className="mt-4 text-lg text-[var(--color-text-muted)]">
          We are making AI transparent, trustworthy, and observable. Xylont
          empowers teams to understand exactly how their AI agents make
          decisions — from reasoning traces to multi-agent collaboration
          patterns — so they can deploy with confidence.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
          Our Story
        </h2>
        <p className="mt-4 text-lg text-[var(--color-text-muted)]">
          Founded in Cambridge, UK, Xylont was born from a simple observation:
          as AI systems grow more powerful and autonomous, they become harder to
          understand. Our founders — AI researchers and distributed systems
          engineers — saw that the industry was building increasingly capable
          agents without the tooling to observe, explain, or trust them. Xylont
          exists to close that gap.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
          The Team
        </h2>
        <p className="mt-4 text-lg text-[var(--color-text-muted)]">
          We are AI researchers, software engineers, and product designers based
          in Cambridge, United Kingdom. Our team brings expertise in
          explainable AI, multi-agent systems, distributed computing, and
          human-computer interaction — united by the belief that powerful AI
          deserves powerful observability.
        </p>
      </section>

      <Card>
        <CardContent className="py-6 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">
            Based in Cambridge, UK — building the future of AI observability.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
