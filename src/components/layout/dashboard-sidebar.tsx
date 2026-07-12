"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface DashboardSidebarProps {
  user: {
    name?: string | null;
    email?: string | null;
    role?: string;
  };
}

export function DashboardSidebar({ user }: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col border-r border-[var(--color-border)] bg-[var(--color-card-bg)]">
      <div className="border-b border-[var(--color-border)] px-6 py-4">
        <Link
          href="/admin"
          className="text-lg font-bold text-[var(--color-text-primary)]"
        >
          {SITE.name}
        </Link>
        <p className="mt-1 text-xs text-[var(--color-text-muted)]">
          {user.email}
        </p>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {NAV_LINKS.dashboard.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm transition-colors",
                  pathname === link.href
                    ? "bg-[var(--color-accent)] text-white"
                    : "text-[var(--color-text-muted)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
