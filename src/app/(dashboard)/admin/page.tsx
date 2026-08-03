import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Users, List } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">
        Admin Dashboard
      </h1>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Welcome to the Xylont administration panel.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/admin/waitlist">
          <Card className="transition-shadow hover:shadow-lg cursor-pointer">
            <CardContent className="flex items-center gap-4 p-6">
              <List
                className="h-8 w-8 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-semibold text-[var(--color-text-primary)]">
                  Waitlist
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  View and manage waitlist entries
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/users">
          <Card className="transition-shadow hover:shadow-lg cursor-pointer">
            <CardContent className="flex items-center gap-4 p-6">
              <Users
                className="h-8 w-8 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-semibold text-[var(--color-text-primary)]">
                  Users
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Manage user accounts and roles
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
