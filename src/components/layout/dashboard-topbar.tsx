import { signOut } from "@/auth/config";
import { Button } from "@/components/ui/button";

interface DashboardTopbarProps {
  user: {
    name?: string | null;
    role?: string;
  };
}

export function DashboardTopbar({ user }: DashboardTopbarProps) {
  return (
    <header className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-card-bg)] px-6 py-3">
      <div>
        <span className="text-sm font-medium text-[var(--color-text-primary)]">
          {user.name || "User"}
        </span>
        <span className="ml-2 text-xs text-[var(--color-text-muted)]">
          ({user.role})
        </span>
      </div>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <Button variant="ghost" size="sm" type="submit">
          Sign Out
        </Button>
      </form>
    </header>
  );
}
