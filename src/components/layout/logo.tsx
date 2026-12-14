import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

/**
 * Three stacked levels joined by one thread: the same entity followed
 * from system, to module, to source.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <rect x="2" y="3" width="20" height="4" rx="1.5" fill="var(--color-accent)" opacity="0.35" />
      <rect x="5" y="10" width="14" height="4" rx="1.5" fill="var(--color-accent)" opacity="0.65" />
      <rect x="8" y="17" width="8" height="4" rx="1.5" fill="var(--color-accent)" />
      <path d="M12 7v3M12 14v3" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
