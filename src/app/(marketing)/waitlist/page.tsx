import { Card, CardContent } from "@/components/ui/card";
import { WaitlistForm } from "@/components/marketing/waitlist-form";

export default function WaitlistPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)] text-center">
        Join the Waitlist
      </h1>
      <p className="mt-4 text-lg text-[var(--color-text-muted)] text-center">
        Be the first to access Xylont when early access opens.
      </p>

      <Card className="mt-10">
        <CardContent className="p-6">
          <WaitlistForm />
        </CardContent>
      </Card>

      <div className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
          What you will get with early access:
        </h2>
        <ul className="space-y-2 text-sm text-[var(--color-text-muted)]">
          <li>Full access to the Xylont observability dashboard</li>
          <li>Real-time agent tracing and explainability tools</li>
          <li>Priority support from the Xylont engineering team</li>
          <li>Influence the product roadmap with your feedback</li>
        </ul>
      </div>

      <p className="mt-8 text-center text-xs text-[var(--color-text-muted)]">
        We respect your privacy. No spam, ever.
      </p>
    </div>
  );
}
