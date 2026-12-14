import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-6xl font-bold text-[var(--color-accent)]">404</h1>
      <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
        Page not found
      </h2>
      <p className="text-[var(--color-text-muted)]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-[var(--color-accent)] px-6 py-2 text-[var(--color-accent-contrast)] transition-colors hover:bg-[var(--color-accent-hover)]"
      >
        Go home
      </Link>
    </div>
  );
}
