#!/usr/bin/env node
/**
 * Builds the compact dataset behind the interactive explorer in the blog post
 * "Software engineering is becoming a job of reading code and shipping fast".
 *
 * Input:  analysis/output/dashboard_data.json from
 *         https://github.com/Xylont/2026-Software-Engineering-Job-Analysis
 * Output: src/content/blog/data/job-analysis-2026.json
 *
 * Usage:  node scripts/build-job-analysis-data.mjs <path-to-dashboard_data.json>
 *
 * Only the fields the explorer needs are kept. Titles, employers, links and
 * description text are left out, so the site republishes no posting content.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const input = process.argv[2];
if (!input) {
  console.error("Usage: node scripts/build-job-analysis-data.mjs <dashboard_data.json>");
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const output = resolve(here, "../src/content/blog/data/job-analysis-2026.json");
const { meta, summary, jobs } = JSON.parse(readFileSync(input, "utf8"));

const split = (value) => (value ? String(value).split(" | ") : []);
const byCountThenName = (counts) =>
  [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
const tally = (values) => {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
};

const roleFamilies = byCountThenName(tally(jobs.map((job) => job.roleFamily)));
const seniorities = byCountThenName(tally(jobs.map((job) => job.seniority)));
const workModes = byCountThenName(tally(jobs.map((job) => job.workMode)));
const skills = byCountThenName(tally(jobs.flatMap((job) => split(job.skills))));
const signals = meta.signalGroups.flatMap((group) =>
  group.signals.map((signal) => ({
    group: group.label,
    name: signal.name,
    column: `${group.id}Signals`,
  }))
);

const rows = jobs.map((job) => [
  roleFamilies.indexOf(job.roleFamily),
  seniorities.indexOf(job.seniority),
  workModes.indexOf(job.workMode),
  meta.segments.indexOf(job.segment),
  job.strongMatch ? 1 : 0,
  job.salaryMidAnnual == null ? null : Math.round(job.salaryMidAnnual),
  signals.flatMap((signal, index) =>
    split(job[signal.column]).includes(signal.name) ? [index] : []
  ),
  split(job.skills).map((skill) => skills.indexOf(skill)),
]);

const data = {
  meta: {
    repository: "https://github.com/Xylont/2026-Software-Engineering-Job-Analysis",
    generated: meta.generated,
    scriptSha256: meta.pipeline.scriptSha256,
    configSha256: meta.pipeline.configSha256,
    inputs: meta.inputs.map(({ file, rows: rowCount, sha256 }) => ({
      file,
      rows: rowCount,
      sha256,
    })),
    funnel: summary.funnel,
  },
  roleFamilies,
  seniorities,
  workModes,
  segments: meta.segments,
  signals: signals.map(({ group, name }) => ({ group, name })),
  skills,
  rows,
};

writeFileSync(output, JSON.stringify(data) + "\n");
console.log(`Wrote ${rows.length} postings to ${output}`);
