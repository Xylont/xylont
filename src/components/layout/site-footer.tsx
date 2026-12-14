import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[var(--color-text-muted)]">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="flex items-center gap-2 text-base font-semibold text-[var(--color-text-primary)]">
              <img src="/svg/logo-mark.svg" alt={SITE.name} className="h-6 w-6" />
              {SITE.name}
            </p>
            <p className="mt-3 max-w-xs">{SITE.tagline}.</p>
            <p className="mt-3">
              <a
                href={`mailto:${SITE.email}`}
                className="underline decoration-[var(--color-border-strong)] underline-offset-4 hover:text-[var(--color-text-primary)]"
              >
                {SITE.email}
              </a>
            </p>
          </div>
          {NAV_LINKS.footer.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <h2 className="font-semibold text-[var(--color-text-primary)]">
                {group.heading}
              </h2>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-[var(--color-text-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--color-border)] pt-6 md:flex-row md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.legalName} {SITE.location}.
          </p>
          <p>Product names and roadmap are subject to change before release.</p>
        </div>
      </div>
    </footer>
  );
}
