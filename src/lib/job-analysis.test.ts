import { describe, it, expect } from "vitest";
import raw from "@/content/blog/data/job-analysis-2026.json";
import {
  NO_FILTERS,
  decodePostings,
  filterPostings,
  formatUsd,
  headline,
  payBySegment,
  percent,
  quantile,
  segmentCounts,
  shareByGroup,
  signalShares,
  skillGaps,
  verifyFunnel,
  type JobAnalysisData,
} from "./job-analysis";

const data = raw as JobAnalysisData;
const postings = decodePostings(data);

describe("job analysis dataset", () => {
  it("reproduces the headline figures published in the blog post", () => {
    const all = headline(postings);
    expect(all.postings).toBe(333);
    expect(all.code).toBe(196);
    expect(all.fast).toBe(210);
    expect(all.both).toBe(141);
    expect(percent(all.both, all.postings)).toBe(42);
    expect(all.medianPayBoth).toBe(193000);
    expect(all.medianPayRest).toBe(197500);
  });

  it("matches the pipeline's own funnel summary", () => {
    expect(verifyFunnel(data)).toBe(true);
  });

  it("detects a dataset whose rows disagree with its summary", () => {
    const broken = {
      ...data,
      meta: { ...data.meta, funnel: { ...data.meta.funnel, target: 1 } },
    };
    expect(verifyFunnel(broken)).toBe(false);
  });

  it("counts the four segments", () => {
    const counts = segmentCounts(postings, data.segments);
    expect(counts.map((segment) => segment.postings)).toEqual([141, 55, 69, 68]);
    expect(counts[3].share).toBe(20);
  });

  it("reproduces the role-family table", () => {
    const roles = shareByGroup(postings, "roleFamily", data.roleFamilies);
    const backend = roles.find((role) => role.key === "Backend");
    expect(backend).toEqual({ key: "Backend", postings: 46, both: 24, share: 52 });
    expect(roles[0].key).toBe("AI / ML");
  });

  it("reproduces signal and skill shares", () => {
    const signals = signalShares(postings, data.signals);
    expect(signals.find((signal) => signal.name === "CI/CD")?.allShare).toBe(23);
    expect(signals.find((signal) => signal.name === "Pace culture")?.allShare).toBe(53);
    const gaps = skillGaps(postings, data.skills, 28);
    const observability = gaps.find((gap) => gap.skill === "Observability");
    expect(observability?.bothShare).toBe(45);
    expect(observability?.restShare).toBe(22);
  });

  it("limits skill gaps and sorts by widest lead", () => {
    const gaps = skillGaps(postings, data.skills, 5);
    expect(gaps).toHaveLength(5);
    expect(gaps[0].gap).toBeGreaterThanOrEqual(gaps[4].gap);
    expect(skillGaps([], data.skills)).toEqual([]);
  });

  it("reports pay ranges per segment in order", () => {
    const pay = payBySegment(postings, data.segments);
    expect(pay[0].segment).toBe("Both");
    expect(pay[0].withPay).toBe(114);
    expect(pay[0].p25).toBeLessThan(pay[0].median);
    expect(payBySegment([], data.segments)).toEqual([]);
  });
});

describe("filterPostings", () => {
  it("returns everything with no filters", () => {
    expect(filterPostings(postings, NO_FILTERS)).toHaveLength(333);
  });

  it("filters by one dimension and can skip it", () => {
    const filters = { ...NO_FILTERS, roleFamily: "Backend" };
    expect(filterPostings(postings, filters)).toHaveLength(46);
    expect(filterPostings(postings, filters, "roleFamily")).toHaveLength(333);
  });

  it("combines dimensions", () => {
    const filtered = filterPostings(postings, {
      roleFamily: "Backend",
      seniority: "Senior",
      workMode: "",
    });
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.every((p) => p.roleFamily === "Backend" && p.seniority === "Senior")).toBe(true);
  });
});

describe("helpers", () => {
  it("percent guards against an empty whole", () => {
    expect(percent(1, 0)).toBe(0);
    expect(percent(1, 3)).toBe(33);
  });

  it("quantile interpolates", () => {
    expect(quantile([], 0.5)).toBeNull();
    expect(quantile([10, 20], 0.5)).toBe(15);
    expect(quantile([1, 2, 3], 0.5)).toBe(2);
  });

  it("formats pay", () => {
    expect(formatUsd(193000)).toBe("$193K");
    expect(formatUsd(197500)).toBe("$197.5K");
    expect(formatUsd(null)).toBe("n/a");
  });

  it("headline handles an empty view", () => {
    const empty = headline([]);
    expect(empty.postings).toBe(0);
    expect(empty.medianPayBoth).toBeNull();
  });
});
