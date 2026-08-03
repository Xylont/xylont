import { MapPin, Users, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const PARTNER_NAMES = ["AWS", "OpenAI", "LangChain"] as const;

export function TrustSignals() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 text-center">
      <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
        Trusted by AI Teams
      </h2>

      <Card className="mt-8">
        <CardContent className="flex flex-col items-center gap-6 py-8">
          {/* Credentials row */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Badge variant="outline">
              <MapPin className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              {SITE.location}
            </Badge>
            <Badge variant="outline">
              <Users className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Built by AI Researchers
            </Badge>
            <Badge variant="outline">
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Enterprise-Grade Security
            </Badge>
          </div>

          {/* Partner badges row */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p className="text-sm text-[var(--color-text-muted)]">
              Built for teams using
            </p>
            {PARTNER_NAMES.map((name) => (
              <Badge key={name} variant="default">
                {name}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
