/**
 * Pure logic behind the job-postings explorer. The dataset is the compact
 * file written by scripts/build-job-analysis-data.mjs; every figure shown in
 * the explorer is recomputed here from the per-posting rows.
 */

export interface JobAnalysisData {
  meta: {
    repository: string;
    generated: string;
    scriptSha256: string;
    configSha256: string;
    inputs: { file: string; rows: number; sha256: string }[];
    funnel: {
      rawPostings: number;
      cohort: number;
      codeUnderstanding: number;
      fastDeployment: number;
      target: number;
      strongMatch: number;
    };
  };
  roleFamilies: string[];
  seniorities: string[];
  workModes: string[];
  /** Order is fixed by the pipeline: both, code only, fast only, neither. */
  segments: string[];
  signals: { group: string; name: string }[];
  skills: string[];
  /** [role, seniority, workMode, segment, strongMatch, payMid, signals, skills] */
  rows: unknown[][];
}

export interface Posting {
  roleFamily: string;
  seniority: string;
  workMode: string;
  segment: string;
  code: boolean;
  fast: boolean;
  both: boolean;
  strongMatch: boolean;
  payMid: number | null;
  signals: number[];
  skills: number[];
}

export interface Filters {
  roleFamily: string;
  seniority: string;
  workMode: string;
}

export const NO_FILTERS: Filters = { roleFamily: "", seniority: "", workMode: "" };

const SEGMENT_BOTH = 0;
const SEGMENT_CODE_ONLY = 1;
const SEGMENT_FAST_ONLY = 2;

export function decodePostings(data: JobAnalysisData): Posting[] {
  return data.rows.map((row) => {
    const [role, seniority, workMode, segment, strong, payMid, signals, skills] =
      row as [number, number, number, number, number, number | null, number[], number[]];
    return {
      roleFamily: data.roleFamilies[role],
      seniority: data.seniorities[seniority],
      workMode: data.workModes[workMode],
      segment: data.segments[segment],
      code: segment === SEGMENT_BOTH || segment === SEGMENT_CODE_ONLY,
      fast: segment === SEGMENT_BOTH || segment === SEGMENT_FAST_ONLY,
      both: segment === SEGMENT_BOTH,
      strongMatch: strong === 1,
      payMid,
      signals,
      skills,
    };
  });
}

export function filterPostings(
  postings: Posting[],
  filters: Filters,
  skip?: keyof Filters
): Posting[] {
  return postings.filter((posting) =>
    (Object.keys(filters) as (keyof Filters)[]).every(
      (key) => key === skip || !filters[key] || posting[key] === filters[key]
    )
  );
}

export function percent(part: number, whole: number): number {
  return whole ? Math.round((100 * part) / whole) : 0;
}

/** Linear-interpolated quantile, matching the original dashboard and pandas. */
export function quantile(sorted: number[], p: number): number | null {
  if (!sorted.length) return null;
  const index = (sorted.length - 1) * p;
  const lo = Math.floor(index);
  const hi = Math.ceil(index);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (index - lo);
}

function payValues(postings: Posting[]): number[] {
  return postings
    .map((posting) => posting.payMid)
    .filter((value): value is number => value != null)
    .sort((a, b) => a - b);
}

export interface Headline {
  postings: number;
  code: number;
  fast: number;
  both: number;
  strongMatch: number;
  medianPayBoth: number | null;
  medianPayRest: number | null;
  paidBoth: number;
}

export function headline(postings: Posting[]): Headline {
  const both = postings.filter((posting) => posting.both);
  const payBoth = payValues(both);
  return {
    postings: postings.length,
    code: postings.filter((posting) => posting.code).length,
    fast: postings.filter((posting) => posting.fast).length,
    both: both.length,
    strongMatch: both.filter((posting) => posting.strongMatch).length,
    medianPayBoth: quantile(payBoth, 0.5),
    medianPayRest: quantile(payValues(postings.filter((posting) => !posting.both)), 0.5),
    paidBoth: payBoth.length,
  };
}

export interface SegmentCount {
  segment: string;
  postings: number;
  share: number;
}

export function segmentCounts(postings: Posting[], segments: string[]): SegmentCount[] {
  return segments.map((segment) => {
    const count = postings.filter((posting) => posting.segment === segment).length;
    return { segment, postings: count, share: percent(count, postings.length) };
  });
}

export interface GroupShare {
  key: string;
  postings: number;
  both: number;
  share: number;
}

/** Share asking for both within each value of a dimension, largest group first. */
export function shareByGroup(
  postings: Posting[],
  dimension: keyof Filters,
  order: string[]
): GroupShare[] {
  return order
    .map((key) => {
      const group = postings.filter((posting) => posting[dimension] === key);
      const both = group.filter((posting) => posting.both).length;
      return { key, postings: group.length, both, share: percent(both, group.length) };
    })
    .filter((group) => group.postings > 0)
    .sort((a, b) => b.postings - a.postings);
}

export interface SignalShare {
  group: string;
  name: string;
  allShare: number;
  bothShare: number;
}

export function signalShares(
  postings: Posting[],
  signals: JobAnalysisData["signals"]
): SignalShare[] {
  const both = postings.filter((posting) => posting.both);
  return signals.map((signal, index) => ({
    group: signal.group,
    name: signal.name,
    allShare: percent(
      postings.filter((posting) => posting.signals.includes(index)).length,
      postings.length
    ),
    bothShare: percent(
      both.filter((posting) => posting.signals.includes(index)).length,
      both.length
    ),
  }));
}

export interface SkillGap {
  skill: string;
  bothShare: number;
  restShare: number;
  gap: number;
}

/** Skills with the widest lead among postings asking for both. */
export function skillGaps(postings: Posting[], skills: string[], limit = 8): SkillGap[] {
  const both = postings.filter((posting) => posting.both);
  const rest = postings.filter((posting) => !posting.both);
  if (!both.length) return [];
  return skills
    .map((skill, index) => {
      const bothShare = percent(
        both.filter((posting) => posting.skills.includes(index)).length,
        both.length
      );
      const restShare = percent(
        rest.filter((posting) => posting.skills.includes(index)).length,
        rest.length
      );
      return { skill, bothShare, restShare, gap: bothShare - restShare };
    })
    .sort((a, b) => b.gap - a.gap)
    .slice(0, limit);
}

export interface PayRange {
  segment: string;
  withPay: number;
  p25: number;
  median: number;
  p75: number;
}

export function payBySegment(postings: Posting[], segments: string[]): PayRange[] {
  return segments.flatMap((segment) => {
    const values = payValues(postings.filter((posting) => posting.segment === segment));
    if (!values.length) return [];
    return [
      {
        segment,
        withPay: values.length,
        p25: quantile(values, 0.25) as number,
        median: quantile(values, 0.5) as number,
        p75: quantile(values, 0.75) as number,
      },
    ];
  });
}

export function formatUsd(value: number | null): string {
  if (value == null || Number.isNaN(value)) return "n/a";
  const thousands = Math.round(value / 100) / 10;
  return `$${thousands.toLocaleString("en-US")}K`;
}

/** Recount the headline funnel from the rows and compare with the pipeline's own summary. */
export function verifyFunnel(data: JobAnalysisData): boolean {
  const all = headline(decodePostings(data));
  const { funnel } = data.meta;
  return (
    all.postings === funnel.cohort &&
    all.code === funnel.codeUnderstanding &&
    all.fast === funnel.fastDeployment &&
    all.both === funnel.target &&
    all.strongMatch === funnel.strongMatch
  );
}
