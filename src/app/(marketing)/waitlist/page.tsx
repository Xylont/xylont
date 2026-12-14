import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/marketing/page-header";
import { WaitlistForm } from "@/components/marketing/waitlist-form";

export const metadata: Metadata = {
  title: "Join the waitlist",
  description:
    "Get early access to Xylont's first product, the visual software engineering environment, starting with Python repositories.",
  alternates: { canonical: "/waitlist" },
};

const BENEFITS = [
  "Early access to the visual engineering environment, starting with Python repositories",
  "A say in which views, languages and edit operations come next",
  "Our research posts, with the data behind them",
] as const;

export default function WaitlistPage() {
  return (
    <>
      <PageHeader
        title="Join the waitlist"
        lead="Be among the first to open your own codebase in our first product when early access to the MVP begins."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
            What you get with early access
          </h2>
          <ul className="mt-5 space-y-4">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex gap-3 leading-7 text-[var(--color-text-muted)]">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-[var(--color-text-muted)]">
            We respect your privacy. No spam, ever.
          </p>
        </div>
        <Card>
          <CardContent className="p-6 sm:p-8">
            <WaitlistForm />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
