import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "default" | "accent" | "outline";
  className?: string;
  children: React.ReactNode;
}

export function Badge({ variant = "default", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]":
            variant === "default",
          "bg-[var(--color-accent)] text-[var(--color-accent-contrast)]": variant === "accent",
          "border border-[var(--color-border)] text-[var(--color-text-muted)]":
            variant === "outline",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
