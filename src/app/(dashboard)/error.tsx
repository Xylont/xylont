"use client";

import { Button } from "@/components/ui/button";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar stays visible during errors */}
      <div className="w-64 border-r border-[var(--color-border)] bg-[var(--color-card-bg)] p-4">
        <span className="text-lg font-bold text-[var(--color-text-primary)]">
          Xylont
        </span>
      </div>
      {/* Error content */}
      <div className="flex flex-1 flex-col items-center justify-center p-6">
        <div className="max-w-md text-center">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Something went wrong
          </h2>
          <p className="mt-2 text-[var(--color-text-muted)]">
            {error.message || "An unexpected error occurred in the dashboard."}
          </p>
          <div className="mt-6 flex gap-3 justify-center">
            <Button onClick={reset}>Try again</Button>
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Reload page
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
