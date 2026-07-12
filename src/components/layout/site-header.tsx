import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="text-xl font-bold text-[var(--color-text-primary)]"
        >
          {SITE.name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.marketing.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
          </Link>
          <Link href="/waitlist">
            <Button size="sm">Join Waitlist</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
