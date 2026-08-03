import { auth, signOut } from "@/auth/config";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Shield } from "lucide-react";

export default async function SettingsPage() {
  const session = await auth();
  const user = session?.user;

  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
        Settings
      </h2>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Account settings and preferences.
      </p>

      <Card className="mt-8 max-w-lg">
        <CardContent className="space-y-4 p-6">
          <div className="flex items-center gap-3">
            <User
              className="h-5 w-5 text-[var(--color-accent)] shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-[var(--color-text-muted)]">Name</p>
              <p className="font-medium text-[var(--color-text-primary)]">
                {user?.name || "Not set"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail
              className="h-5 w-5 text-[var(--color-accent)] shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-[var(--color-text-muted)]">Email</p>
              <p className="font-medium text-[var(--color-text-primary)]">
                {user?.email || "Not set"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Shield
              className="h-5 w-5 text-[var(--color-accent)] shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-[var(--color-text-muted)]">Role</p>
              <Badge
                variant={
                  user?.role === "ADMIN" || user?.role === "SUPER_ADMIN"
                    ? "accent"
                    : "default"
                }
              >
                {user?.role || "USER"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6">
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <Button variant="secondary" type="submit">
            Sign Out
          </Button>
        </form>
      </div>
    </div>
  );
}
