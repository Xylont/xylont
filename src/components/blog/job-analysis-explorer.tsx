"use client";

import { useMemo, useState } from "react";
import { RotateCcw, ShieldCheck, TriangleAlert } from "lucide-react";
import raw from "@/content/blog/data/job-analysis-2026.json";
import { cn } from "@/lib/utils";
import {
  NO_FILTERS,
  decodePostings,
  filterPostings,
  formatUsd,
  headline,
  payBySegment,
  percent,
  segmentCounts,
  shareByGroup,
  signalShares,
  skillGaps,
  verifyFunnel,
  type Filters,
  type JobAnalysisData,
} from "@/lib/job-analysis";

const DATA = raw as JobAnalysisData;
const POSTINGS = decodePostings(DATA);
const FUNNEL_OK = verifyFunnel(DATA);

const FILTER_FIELDS = [
  { key: "roleFamily", label: "Role family", all: "All role families", options: DATA.roleFamilies },
  { key: "seniority", label: "Seniority", all: "All seniority levels", options: DATA.seniorities },
  { key: "workMode", label: "Work mode", all: "All work modes", options: DATA.workModes },
] as const satisfies readonly {
  key: keyof Filters;
  label: string;
  all: string;
  options: string[];
}[];

const PRIMARY = "var(--color-chart-primary)";
const NEUTRAL = "var(--color-chart-neutral)";
const ROW =
  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 text-sm sm:grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)_auto]";
/** On narrow screens the mark drops to its own full-width line under the label and value. */
const MARK = "order-last col-span-2 sm:order-none sm:col-span-1";

function Panel({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card-bg)] p-4 sm:p-5">
      <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</h3>
      <p className="mt-1 text-xs text-[var(--color-text-muted)]">{note}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Legend({ primary, neutral }: { primary: string; neutral: string }) {
  return (
    <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--color-text-muted)]">
      <li className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: PRIMARY }} />
        {primary}
      </li>
      <li className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: NEUTRAL }} />
        {neutral}
      </li>
    </ul>
  );
}

function Bar({ share, color }: { share: number; color: string }) {
  return (
    <span className={cn(MARK, "block h-3 rounded-[4px] bg-[var(--color-chart-track)]")}>
      <span
        className="block h-full min-w-[2px] rounded-[4px] transition-[width] duration-300"
        style={{ width: `${share}%`, background: color }}
      />
    </span>
  );
}

/** Two shares on one 0–max scale: grey dot for the comparison, accent for "both". */
function Dumbbell({ primary, neutral, max }: { primary: number; neutral: number; max: number }) {
  const a = (100 * primary) / max;
  const b = (100 * neutral) / max;
  return (
    <span className={cn(MARK, "relative mx-1.5 block h-3")}>
      <span className="absolute inset-x-[-6px] top-[5px] h-0.5 bg-[var(--color-chart-track)]" />
      <span
        className="absolute top-1 h-1 opacity-60 transition-all duration-300"
        style={{ left: `${Math.min(a, b)}%`, width: `${Math.abs(a - b)}%`, background: NEUTRAL }}
      />
      <span
        className="absolute top-0 h-3 w-3 -translate-x-1/2 rounded-full ring-2 ring-[var(--color-card-bg)] transition-all duration-300"
        style={{ left: `${b}%`, background: NEUTRAL }}
      />
      <span
        className="absolute top-0 h-3 w-3 -translate-x-1/2 rounded-full ring-2 ring-[var(--color-card-bg)] transition-all duration-300"
        style={{ left: `${a}%`, background: PRIMARY }}
      />
    </span>
  );
}

function Empty() {
  return (
    <p className="text-sm text-[var(--color-text-muted)]">No postings match these filters.</p>
  );
}

export function JobAnalysisExplorer() {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);

  const view = useMemo(() => {
    const postings = filterPostings(POSTINGS, filters);
    const signals = signalShares(postings, DATA.signals);
    const skills = skillGaps(postings, DATA.skills, 8);
    const pay = payBySegment(postings, DATA.segments);
    return {
      totals: headline(postings),
      segments: segmentCounts(postings, DATA.segments),
      roles: shareByGroup(
        filterPostings(POSTINGS, filters, "roleFamily"),
        "roleFamily",
        DATA.roleFamilies
      ),
      signals,
      signalMax: Math.max(10, ...signals.flatMap((s) => [s.allShare, s.bothShare])),
      skills,
      skillMax: Math.max(10, ...skills.flatMap((s) => [s.bothShare, s.restShare])),
      pay,
    };
  }, [filters]);

  const { totals } = view;
  const filtered = Object.values(filters).some(Boolean);
  const payLo = Math.floor(Math.min(...view.pay.map((r) => r.p25)) / 20000) * 20000;
  const payHi = Math.ceil(Math.max(...view.pay.map((r) => r.p75)) / 20000) * 20000;
  const payPos = (value: number) =>
    payHi > payLo ? (100 * (value - payLo)) / (payHi - payLo) : 50;

  const tiles = [
    { label: "Postings in view", value: totals.postings.toLocaleString("en-US"), note: `of ${POSTINGS.length} software postings` },
    { label: "Ask for code understanding", value: `${percent(totals.code, totals.postings)}%`, note: `${totals.code} postings` },
    { label: "Ask for fast deployment", value: `${percent(totals.fast, totals.postings)}%`, note: `${totals.fast} postings` },
    { label: "Ask for both", value: `${percent(totals.both, totals.postings)}%`, note: `${totals.both} postings`, accent: true },
    { label: "Median listed pay, both", value: formatUsd(totals.medianPayBoth), note: `others ${formatUsd(totals.medianPayRest)}` },
  ];

  return (
    <figure
      aria-label="Interactive explorer: software job postings 2026"
      className="not-prose my-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 shadow-[var(--color-card-shadow)] sm:p-6"
    >
      <div className="flex flex-wrap items-end gap-3">
        {FILTER_FIELDS.map((field) => (
          <label key={field.key} className="flex min-w-[9rem] flex-1 flex-col gap-1 text-xs font-medium text-[var(--color-text-muted)]">
            {field.label}
            <select
              value={filters[field.key]}
              onChange={(event) =>
                setFilters((current) => ({ ...current, [field.key]: event.target.value }))
              }
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] px-3 py-2 text-sm font-normal text-[var(--color-text-primary)]"
            >
              <option value="">{field.all}</option>
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button
          type="button"
          onClick={() => setFilters(NO_FILTERS)}
          disabled={!filtered}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] px-3 py-2 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-bg-primary)] disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset filters
        </button>
      </div>

      <p aria-live="polite" className="mt-5 text-base text-[var(--color-text-primary)]">
        {totals.postings ? (
          <>
            <strong>{totals.both}</strong> of <strong>{totals.postings}</strong> postings in view (
            <strong>{percent(totals.both, totals.postings)}%</strong>) ask for both code
            understanding and fast deployment.
          </>
        ) : (
          "No postings match these filters."
        )}
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className={cn(
              "rounded-xl border bg-[var(--color-card-bg)] p-3",
              tile.accent ? "border-[var(--color-accent)]" : "border-[var(--color-border)]"
            )}
          >
            <dt className="text-xs text-[var(--color-text-muted)]">{tile.label}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-[var(--color-text-primary)]">
              {tile.value}
            </dd>
            <dd className="text-xs text-[var(--color-text-muted)]">{tile.note}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="How the two requirements overlap" note="Postings in view, by what the description asks for">
          {totals.postings ? (
            <ul className="space-y-2">
              {view.segments.map((row, index) => (
                <li key={row.segment} className={ROW}>
                  <span className={cn(index === 0 && "font-semibold")}>{row.segment}</span>
                  <Bar share={row.share} color={index === 0 ? PRIMARY : NEUTRAL} />
                  <span className="w-20 text-right tabular-nums text-[var(--color-text-muted)]">
                    {row.postings} ({row.share}%)
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <Empty />
          )}
        </Panel>

        <Panel title="Share asking for both, by role family" note="Select a row to filter everything to that role">
          {view.roles.length ? (
            <ul className="space-y-1">
              {view.roles.map((row) => {
                const active = filters.roleFamily === row.key;
                return (
                  <li key={row.key}>
                    <button
                      type="button"
                      aria-pressed={active}
                      title={`${row.both} of ${row.postings} ${row.key} postings ask for both`}
                      onClick={() =>
                        setFilters((current) => ({
                          ...current,
                          roleFamily: active ? "" : row.key,
                        }))
                      }
                      className={cn(
                        ROW,
                        "w-full rounded-md px-1.5 py-1 text-left hover:bg-[var(--color-bg-secondary)]",
                        active && "bg-[var(--color-accent-soft)] font-semibold"
                      )}
                    >
                      <span>{row.key}</span>
                      <Bar share={row.share} color={PRIMARY} />
                      <span className="w-24 text-right font-normal tabular-nums text-[var(--color-text-muted)]">
                        {row.share}% ({row.both}/{row.postings})
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <Empty />
          )}
        </Panel>

        <Panel title="Which wording appears most" note="Share of postings whose description contains each signal">
          {totals.postings ? (
            <>
              <Legend primary="Postings asking for both" neutral="All postings in view" />
              <ul className="space-y-1.5">
                {view.signals.map((row, index) => (
                  <li key={row.name}>
                    {row.group !== view.signals[index - 1]?.group && (
                      <p className="mb-1 mt-2 text-xs font-semibold text-[var(--color-text-muted)]">
                        {row.group}
                      </p>
                    )}
                    <div className={ROW} title={`${row.name}: ${row.bothShare}% of postings asking for both, ${row.allShare}% of all in view`}>
                      <span>{row.name}</span>
                      <Dumbbell primary={row.bothShare} neutral={row.allShare} max={view.signalMax} />
                      <span className="w-24 text-right tabular-nums text-[var(--color-text-muted)]">
                        {row.bothShare}% vs {row.allShare}%
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <Empty />
          )}
        </Panel>

        <Panel title="Skills that set these roles apart" note="The eight skills with the widest lead in mention rate">
          {view.skills.length ? (
            <>
              <Legend primary="Postings asking for both" neutral="Other postings in view" />
              <ul className="space-y-1.5">
                {view.skills.map((row) => (
                  <li key={row.skill} className={ROW} title={`${row.skill}: ${row.bothShare}% of postings asking for both, ${row.restShare}% of the rest`}>
                    <span>{row.skill}</span>
                    <Dumbbell primary={row.bothShare} neutral={row.restShare} max={view.skillMax} />
                    <span className="w-24 text-right tabular-nums text-[var(--color-text-muted)]">
                      {row.bothShare}% vs {row.restShare}%
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <Empty />
          )}
        </Panel>

        <div className="lg:col-span-2">
          <Panel title="Listed pay by requirement" note="Middle half of annualised pay midpoints, with the median marked. Only postings that list pay">
            {view.pay.length ? (
              <ul className="space-y-2">
                {view.pay.map((row) => (
                  <li key={row.segment} className={ROW} title={`${row.segment}: middle half ${formatUsd(row.p25)} to ${formatUsd(row.p75)}, from ${row.withPay} postings`}>
                    <span className={cn(row.segment === DATA.segments[0] && "font-semibold")}>
                      {row.segment}
                    </span>
                    <span className={cn(MARK, "relative mx-1.5 block h-3")}>
                      <span className="absolute inset-x-[-6px] top-[5px] h-0.5 bg-[var(--color-chart-track)]" />
                      <span
                        className="absolute top-0.5 h-2 rounded-[3px] transition-all duration-300"
                        style={{
                          left: `${payPos(row.p25)}%`,
                          width: `${Math.max(1, payPos(row.p75) - payPos(row.p25))}%`,
                          background: row.segment === DATA.segments[0] ? PRIMARY : NEUTRAL,
                        }}
                      />
                      <span
                        className="absolute -top-0.5 h-4 w-[3px] -translate-x-1/2 rounded-sm bg-[var(--color-text-primary)] transition-all duration-300"
                        style={{ left: `${payPos(row.median)}%` }}
                      />
                    </span>
                    <span className="w-28 text-right tabular-nums text-[var(--color-text-muted)]">
                      {formatUsd(row.median)} (n={row.withPay})
                    </span>
                  </li>
                ))}
                <li className={cn(ROW, "text-xs text-[var(--color-text-muted)]")} aria-hidden="true">
                  <span />
                  <span className={cn(MARK, "mx-1.5 flex justify-between")}>
                    <span>{formatUsd(payLo)}</span>
                    <span>{formatUsd(payHi)}</span>
                  </span>
                  <span className="w-28" />
                </li>
              </ul>
            ) : (
              <Empty />
            )}
          </Panel>
        </div>
      </div>

      <figcaption className="mt-5 space-y-2 text-xs text-[var(--color-text-muted)]">
        <p className="flex items-start gap-1.5">
          {FUNNEL_OK ? (
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
          ) : (
            <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-inferred)]" aria-hidden="true" />
          )}
          <span>
            {FUNNEL_OK
              ? `Lineage check passed: the counts recomputed here from ${POSTINGS.length} records match the pipeline's own summary.`
              : "Lineage check failed: these records do not match the pipeline summary."}{" "}
            Data generated {DATA.meta.generated.slice(0, 10)} from{" "}
            {DATA.meta.inputs
              .map((input) => `${input.file} (${input.rows.toLocaleString("en-US")} rows, sha256 ${input.sha256.slice(0, 12)})`)
              .join(" and ")}
            .
          </span>
        </p>
        <p>
          This is a simplified view. Shares are indicative: classification is by keyword
          pattern. The{" "}
          <a
            href={DATA.meta.repository}
            className="text-[var(--color-accent)] underline underline-offset-2"
          >
            repository
          </a>{" "}
          holds the full dashboard, the rules, and the sentences behind each match.
        </p>
      </figcaption>
    </figure>
  );
}
