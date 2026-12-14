import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LevelExplorer } from "@/components/marketing/level-explorer";

export function HeroSection() {
  return (
    <section className="border-b border-[var(--color-border)]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        <div>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-[var(--color-text-primary)] sm:text-6xl">
            Observability that explains itself.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--color-text-muted)]">
            Xylont builds professional, AI-powered observability systems: they show what a
            complex system is doing, explain why, and tie every claim to its evidence. Our
            first product applies this to software, where AI now writes much of the code
            and someone still has to understand it.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/waitlist">Join the waitlist</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/products">See the first product</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-[var(--color-text-muted)]">
            Built in Cambridge, UK. The first product is at MVP stage.
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm text-[var(--color-text-muted)]">
            The idea behind our first product, a visual engineering environment. Try it: change level, or select a node to go deeper.
          </p>
          <LevelExplorer />
        </div>
      </div>
    </section>
  );
}
