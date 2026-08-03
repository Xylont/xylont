import { MapPin, Mail } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/marketing/contact-form";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)]">
        Contact Us
      </h1>
      <p className="mt-4 text-lg text-[var(--color-text-muted)]">
        Get in touch with the Xylont team based in Cambridge, UK.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div>
          <ContactForm />
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 text-[var(--color-accent)] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">
                    Location
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {SITE.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 text-[var(--color-accent)] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">
                    Email
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    hello@xylont.com
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-sm text-[var(--color-text-muted)]">
            We typically respond within one business day.
          </p>
        </div>
      </div>
    </div>
  );
}
