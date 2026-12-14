"use client";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
        Something went wrong
      </h2>
      <p className="text-[var(--color-text-muted)]">
        {error.message || "An unexpected error occurred."}
      </p>
      <button
        onClick={reset}
        className="rounded-lg bg-[var(--color-accent)] px-6 py-2 text-[var(--color-accent-contrast)] transition-colors hover:bg-[var(--color-accent-hover)]"
      >
        Try again
      </button>
    </div>
  );
}
