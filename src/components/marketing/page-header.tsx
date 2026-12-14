interface PageHeaderProps {
  title: string;
  lead: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, lead, children }: PageHeaderProps) {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-text-muted)]">{lead}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
