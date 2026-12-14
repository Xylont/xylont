import Link from "next/link";
import { Button } from "@/components/ui/button";

interface CtaSectionProps {
  title?: string;
  lead?: string;
}

export function CtaSection({
  title = "Be early to the first product",
  lead = "The MVP of the visual engineering environment opens with Python repositories. Join the waitlist, or talk to us about what explainable observability should look like in your field.",
}: CtaSectionProps) {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-[var(--color-text-muted)]">{lead}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/waitlist">Join the waitlist</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/partners">Partner with us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
