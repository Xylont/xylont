import Link from "next/link";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center">
      <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-[var(--color-text-primary)] sm:text-6xl">
        {SITE.tagline}
      </h1>
      <p className="mt-6 max-w-xl text-lg text-[var(--color-text-muted)]">
        {SITE.description}
      </p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link href="/waitlist">
          <Button size="lg">Join the Waitlist</Button>
        </Link>
        <Link href="/platform">
          <Button variant="secondary" size="lg">
            Learn More
          </Button>
        </Link>
      </div>
    </section>
  );
}
