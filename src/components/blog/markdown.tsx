import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

function slugify(children: React.ReactNode): string | undefined {
  if (typeof children !== "string") return undefined;
  return children
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const LINK =
  "text-[var(--color-accent)] underline decoration-[var(--color-border-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]";

const components: Components = {
  h2: ({ children }) => (
    <h2
      id={slugify(children)}
      className="mt-14 text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3
      id={slugify(children)}
      className="mt-10 text-xl font-semibold text-[var(--color-text-primary)]"
    >
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mt-5 text-[1.0625rem] leading-8 text-[var(--color-text-primary)]">{children}</p>
  ),
  a: ({ href, children }) => {
    const external = href?.startsWith("http");
    return (
      <a
        href={href}
        className={LINK}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  ul: ({ children }) => (
    <ul className="mt-5 list-disc space-y-3 pl-6 text-[1.0625rem] leading-8 marker:text-[var(--color-border-strong)]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 list-decimal space-y-3 pl-6 text-base leading-7 text-[var(--color-text-muted)] marker:text-[var(--color-text-muted)]">
      {children}
    </ol>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-[var(--color-text-primary)]">{children}</strong>
  ),
  table: ({ children }) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--color-border)]">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)]">{children}</thead>
  ),
  th: ({ children }) => (
    <th scope="col" className="px-4 py-2.5 font-medium">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-t border-[var(--color-border)] px-4 py-2.5 tabular-nums">{children}</td>
  ),
  code: ({ children }) => (
    <code className="rounded bg-[var(--color-bg-secondary)] px-1.5 py-0.5 font-mono text-[0.9em]">
      {children}
    </code>
  ),
};

export function Markdown({ content }: { content: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  );
}
