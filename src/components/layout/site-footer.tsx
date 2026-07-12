import { SITE } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center text-sm text-[var(--color-text-muted)] md:flex-row md:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {SITE.name} Ltd. {SITE.location}.
        </p>
        <p>Explainable AI & Multi-Agent Observability.</p>
      </div>
    </footer>
  );
}
