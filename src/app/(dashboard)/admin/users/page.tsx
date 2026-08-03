import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function AdminUsersPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
        Users
      </h2>
      <p className="mt-2 text-[var(--color-text-muted)]">
        User management for the Xylont platform.
      </p>

      <Card className="mt-8">
        <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
          <Users
            className="h-12 w-12 text-[var(--color-text-muted)]"
            aria-hidden="true"
          />
          <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
            Coming Soon
          </h3>
          <p className="max-w-sm text-sm text-[var(--color-text-muted)]">
            User management features — including role assignment, account
            suspension, and activity logs — will be available in a future update.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
