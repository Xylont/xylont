import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/layout/mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          aria-label={SITE.name}
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[var(--color-text-primary)]"
        >
          <img src="/svg/logo-mark.svg" alt={SITE.name} className="h-8 w-8" />
          {SITE.name}
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-7 md:flex"
        >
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
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">Contact</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/waitlist">Join waitlist</Link>
          </Button>
          <MobileNav links={NAV_LINKS.marketing} />
        </div>
      </div>
    </header>
  );
}
