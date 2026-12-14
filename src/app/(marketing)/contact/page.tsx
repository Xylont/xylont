import type { Metadata } from "next";
import { MapPin, Mail } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/marketing/page-header";
import { ContactForm } from "@/components/marketing/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Xylont about early access, partnerships or our research.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        lead="Questions about early access, a partnership, or the data behind one of our posts: write to us."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <CardContent className="p-6 sm:p-8">
            <ContactForm />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold text-[var(--color-text-primary)]">Email</h2>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-sm text-[var(--color-text-muted)] underline underline-offset-4 hover:text-[var(--color-text-primary)]"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold text-[var(--color-text-primary)]">Location</h2>
                  <p className="text-sm text-[var(--color-text-muted)]">{SITE.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <p className="text-sm text-[var(--color-text-muted)]">
            We typically respond within one business day.
          </p>
        </div>
      </div>
    </>
  );
}
