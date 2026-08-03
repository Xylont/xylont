import { db } from "@/lib/db";
import { waitlistEntries } from "@/db/schema/waitlist";
import type { InferSelectModel } from "drizzle-orm";
import { desc } from "drizzle-orm";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, User, Building2, Clock } from "lucide-react";

type WaitlistEntry = InferSelectModel<typeof waitlistEntries>;

function statusVariant(status: string): "accent" | "default" | "outline" {
  switch (status) {
    case "approved":
      return "accent";
    case "invited":
      return "default";
    case "rejected":
      return "outline";
    default:
      return "outline";
  }
}

export default async function AdminWaitlistPage() {
  const entries = await db
    .select()
    .from(waitlistEntries)
    .orderBy(desc(waitlistEntries.createdAt));

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
        Waitlist Management
      </h2>
      <p className="mt-2 text-[var(--color-text-muted)]">
        View, filter, and export waitlist entries.
      </p>

      {entries.length === 0 ? (
        <Card className="mt-8">
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <Mail
              className="h-12 w-12 text-[var(--color-text-muted)]"
              aria-hidden="true"
            />
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
              No waitlist entries yet
            </h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              When users sign up via the waitlist form, they will appear here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="py-3 pr-4 font-medium text-[var(--color-text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email
                  </span>
                </th>
                <th className="py-3 pr-4 font-medium text-[var(--color-text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    Name
                  </span>
                </th>
                <th className="py-3 pr-4 font-medium text-[var(--color-text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Company
                  </span>
                </th>
                <th className="py-3 pr-4 font-medium text-[var(--color-text-muted)]">Status</th>
                <th className="py-3 font-medium text-[var(--color-text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Date
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry: WaitlistEntry) => (
                <tr
                  key={entry.id}
                  className="border-b border-[var(--color-border)] last:border-0"
                >
                  <td className="py-3 pr-4 text-[var(--color-text-primary)]">
                    {entry.email}
                  </td>
                  <td className="py-3 pr-4 text-[var(--color-text-primary)]">
                    {entry.name}
                  </td>
                  <td className="py-3 pr-4 text-[var(--color-text-primary)]">
                    {entry.company || "—"}
                  </td>
                  <td className="py-3 pr-4">
                    <Badge variant={statusVariant(entry.status)}>
                      {entry.status}
                    </Badge>
                  </td>
                  <td className="py-3 text-[var(--color-text-muted)] text-xs">
                    {new Date(entry.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
