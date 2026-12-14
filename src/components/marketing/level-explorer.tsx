"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Provenance = "parsed" | "inferred";

interface Entity {
  id: string;
  kind: "component" | "module" | "class" | "function";
  name: string;
  note: string;
  provenance: Provenance;
  children?: Entity[];
  /** Relationships among the children, as [from, to] ids. */
  edges?: [string, string][];
  source?: { file: string; firstLine: number; lines: string[]; highlight: [number, number] };
}

/** A small invented Python project, used only to illustrate the idea. */
export const SAMPLE_SYSTEM: Entity[] = [
  { id: "checkout", kind: "component", name: "Checkout", note: "Basket, orders, payment flow", provenance: "inferred" },
  {
    id: "billing",
    kind: "component",
    name: "Billing",
    note: "Invoices, tax, ledger",
    provenance: "inferred",
    edges: [
      ["billing.payments", "billing.invoice"],
      ["billing.invoice", "billing.tax"],
      ["billing.payments", "billing.ledger"],
    ],
    children: [
      {
        id: "billing.invoice",
        kind: "module",
        name: "billing.invoice",
        note: "4 definitions",
        provenance: "parsed",
        edges: [
          ["billing.invoice.Invoice", "billing.invoice.Invoice.add_line"],
          ["billing.invoice.Invoice", "billing.invoice.Invoice.total"],
          ["billing.invoice.load_invoice", "billing.invoice.Invoice"],
        ],
        children: [
          { id: "billing.invoice.Invoice", kind: "class", name: "Invoice", note: "class", provenance: "parsed" },
          { id: "billing.invoice.load_invoice", kind: "function", name: "load_invoice()", note: "function", provenance: "parsed" },
          { id: "billing.invoice.Invoice.add_line", kind: "function", name: "Invoice.add_line()", note: "method", provenance: "parsed" },
          {
            id: "billing.invoice.Invoice.total",
            kind: "function",
            name: "Invoice.total()",
            note: "method",
            provenance: "parsed",
            source: {
              file: "billing/invoice.py",
              firstLine: 38,
              highlight: [42, 45],
              lines: [
                "    def add_line(self, line: Line) -> None:",
                "        self.lines.append(line)",
                "",
                "    @property",
                "    def total(self) -> Decimal:",
                "        net = sum(l.amount for l in self.lines)",
                "        vat = vat_for(net, self.country)",
                "        return net + vat",
              ],
            },
          },
        ],
      },
      { id: "billing.tax", kind: "module", name: "billing.tax", note: "3 definitions", provenance: "parsed" },
      { id: "billing.payments", kind: "module", name: "billing.payments", note: "6 definitions", provenance: "parsed" },
      { id: "billing.ledger", kind: "module", name: "billing.ledger", note: "5 definitions", provenance: "parsed" },
    ],
  },
  { id: "catalogue", kind: "component", name: "Catalogue", note: "Products and pricing", provenance: "inferred" },
  { id: "notifications", kind: "component", name: "Notifications", note: "Email and webhooks", provenance: "inferred" },
];

const SYSTEM_EDGES: [string, string][] = [
  ["checkout", "billing"],
  ["checkout", "catalogue"],
  ["billing", "notifications"],
];

const LEVELS = ["System", "Modules", "Functions", "Source"] as const;
const DEFAULT_PATH = ["billing", "billing.invoice", "billing.invoice.Invoice.total"];

/** Node centres as percentages of the canvas, for up to four nodes. */
const POSITIONS = [
  { x: 27, y: 27 },
  { x: 73, y: 27 },
  { x: 27, y: 73 },
  { x: 73, y: 73 },
];

function resolve(path: string[]): Entity[] {
  const entities: Entity[] = [];
  let siblings: Entity[] | undefined = SAMPLE_SYSTEM;
  for (const id of path) {
    const entity: Entity | undefined = siblings?.find((candidate) => candidate.id === id);
    if (!entity) break;
    entities.push(entity);
    siblings = entity.children;
  }
  return entities;
}

export function LevelExplorer() {
  const [path, setPath] = useState<string[]>(DEFAULT_PATH);
  const [level, setLevel] = useState(0);

  const chain = resolve(path);
  const anchor = chain[chain.length - 1];
  const parent = level === 0 ? undefined : chain[level - 1];
  const nodes = level === 0 ? SAMPLE_SYSTEM : level < 3 ? parent?.children : undefined;
  const edges = level === 0 ? SYSTEM_EDGES : parent?.edges ?? [];
  const source = level === 3 ? chain[2]?.source : undefined;

  function select(entity: Entity) {
    setPath([...path.slice(0, level), entity.id]);
    if (entity.children || entity.source) setLevel(level + 1);
  }

  return (
    <figure className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card-bg)] shadow-[var(--color-card-shadow)]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] px-4 py-3">
        <div role="group" aria-label="Level of abstraction" className="flex rounded-lg bg-[var(--color-bg-secondary)] p-1">
          {LEVELS.map((name, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={level === index}
              onClick={() => setLevel(index)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors sm:px-3 sm:text-sm",
                level === index
                  ? "bg-[var(--color-card-bg)] text-[var(--color-text-primary)] shadow-[var(--color-card-shadow)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              )}
            >
              {name}
            </button>
          ))}
        </div>
        <span className="hidden text-xs text-[var(--color-text-muted)] sm:block">shop (Python)</span>
      </div>

      <div className="canvas-dots relative h-72 overflow-hidden sm:h-80">
        {nodes && (
          <>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              {edges.map(([from, to]) => {
                const a = POSITIONS[nodes.findIndex((node) => node.id === from)];
                const b = POSITIONS[nodes.findIndex((node) => node.id === to)];
                if (!a || !b) return null;
                return (
                  <line
                    key={`${from}-${to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="var(--color-border-strong)"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>
            {nodes.map((node, index) => {
              const selected = path[level] === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => select(node)}
                  style={{ left: `${POSITIONS[index].x}%`, top: `${POSITIONS[index].y}%` }}
                  className={cn(
                    "absolute w-[42%] max-w-[12.5rem] -translate-x-1/2 -translate-y-1/2 rounded-xl border-[1.5px] bg-[var(--color-card-bg)] px-3 py-2.5 text-left transition-colors",
                    node.provenance === "inferred" ? "border-dashed" : "border-solid",
                    selected
                      ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]"
                      : "border-[var(--color-border-strong)] hover:border-[var(--color-accent)]"
                  )}
                >
                  <span
                    className={cn(
                      "block truncate text-sm font-semibold text-[var(--color-text-primary)]",
                      node.kind !== "component" && "font-mono text-[0.8125rem]"
                    )}
                  >
                    {node.name}
                  </span>
                  <span className="block truncate text-xs text-[var(--color-text-muted)]">
                    {node.note}
                  </span>
                </button>
              );
            })}
          </>
        )}

        {source && (
          <div className="absolute inset-3 overflow-auto rounded-xl bg-[var(--color-code-bg)] p-4 font-mono text-xs leading-6 text-[var(--color-code-text)] sm:text-[0.8125rem]">
            <p className="mb-2 text-[var(--color-code-muted)]">{source.file}</p>
            <pre>
              {source.lines.map((line, index) => {
                const number = source.firstLine + index;
                const lit = number >= source.highlight[0] && number <= source.highlight[1];
                return (
                  <span
                    key={number}
                    data-highlight={lit || undefined}
                    className={cn(
                      "block border-l-2 pl-2",
                      lit
                        ? "border-[var(--color-chart-primary)] bg-white/10"
                        : "border-transparent opacity-60"
                    )}
                  >
                    <span className="mr-3 inline-block w-6 select-none text-right text-[var(--color-code-muted)]">
                      {number}
                    </span>
                    {line}
                  </span>
                );
              })}
            </pre>
          </div>
        )}

        {!nodes && !source && (
          <p className="absolute inset-0 flex items-center justify-center px-8 text-center text-sm text-[var(--color-text-muted)]">
            Nothing deeper to show for {anchor.name} in this illustration. Your selection is
            kept: go back up a level, or follow Billing, billing.invoice and Invoice.total().
          </p>
        )}
      </div>

      <figcaption className="space-y-2 border-t border-[var(--color-border)] px-4 py-3 text-xs text-[var(--color-text-muted)]">
        <p>
          Selected, and kept as you change level:{" "}
          <code className="rounded bg-[var(--color-bg-secondary)] px-1.5 py-0.5 font-mono text-[var(--color-text-primary)]">
            {anchor.kind}:{anchor.id}
          </code>
        </p>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-5 rounded border-[1.5px] border-solid border-[var(--color-border-strong)]" />
            Parsed from source
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-5 rounded border-[1.5px] border-dashed border-[var(--color-border-strong)]" />
            Inferred grouping, yours to correct
          </span>
          <span className="ml-auto">Illustration, not a screenshot</span>
        </p>
      </figcaption>
    </figure>
  );
}
