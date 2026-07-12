export default function DashboardLoading() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar skeleton */}
      <div className="w-64 animate-pulse border-r border-[var(--color-border)] bg-[var(--color-card-bg)] p-4">
        <div className="mb-4 h-5 w-24 rounded bg-[var(--color-bg-secondary)]" />
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-8 w-full rounded-lg bg-[var(--color-bg-secondary)]"
            />
          ))}
        </div>
      </div>
      {/* Main skeleton */}
      <div className="flex flex-1 flex-col">
        <div className="h-14 animate-pulse border-b border-[var(--color-border)] bg-[var(--color-card-bg)]" />
        <div className="flex-1 p-6">
          <div className="h-8 w-48 rounded bg-[var(--color-bg-secondary)]" />
          <div className="mt-4 h-4 w-96 rounded bg-[var(--color-bg-secondary)]" />
        </div>
      </div>
    </div>
  );
}
