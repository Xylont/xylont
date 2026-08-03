import Link from "next/link";
import { HeroSection } from "@/components/marketing/hero-section";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { TrustSignals } from "@/components/marketing/trust-signals";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureGrid />
      <TrustSignals />
      <section className="py-16 text-center bg-[var(--color-bg-secondary)]">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">
            Ready to Transform Your AI Observability?
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-muted)]">
            Join the waitlist and be the first to experience transparent,
            explainable multi-agent AI.
          </p>
          <div className="mt-8">
            <Link href="/waitlist">
              <Button size="lg">Join the Waitlist</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
