export type ProductStatus = "In development" | "Planned" | "Available";

export interface Product {
  id: string;
  name: string;
  status: ProductStatus;
  statusNote: string;
  summary: string;
  description: string;
  points: string[];
  audience: string;
  action: { label: string; href: string };
}

export const PRODUCTS = [
  {
    id: "visual-engineering",
    name: "Visual Software Engineering Environment",
    status: "In development",
    statusNote: "First product. MVP in progress, early access through the waitlist",
    summary:
      "Explainable observability for codebases: a desktop environment for understanding and changing real software through synchronised views, from system topology down to source.",
    description:
      "Open a repository and move between levels of abstraction without losing your place. Change the software at the level you are looking at: every edit, whether drawn, typed in plain language or proposed by a model, becomes a source diff you review before it is applied.",
    points: [
      "Hierarchy, dependency, source and change views over one model of the codebase",
      "Component groupings proposed for you, clearly marked as inferred, and yours to correct",
      "Rename and move from the canvas, carried out as real refactorings",
      "Explanations grounded in the code they cite",
      "Static validation of every proposed change, and an audit log of what the model saw and what you decided",
    ],
    audience:
      "Engineers joining an unfamiliar codebase, reviewers of AI-generated changes, and teams maintaining long-lived systems.",
    action: { label: "Join the waitlist", href: "/waitlist" },
  },
  {
    id: "agent-observability",
    name: "Agent Observability",
    status: "Planned",
    statusNote: "On the roadmap, after the first product",
    summary:
      "Explainability for multi-agent AI systems: what each agent was shown, what it proposed, and who decided.",
    description:
      "The same foundations, applied to AI systems themselves. Agent reasoning traces are brought into one model where every step is tied to its evidence, so a team can inspect, explain and account for what an AI system did.",
    points: [
      "Reasoning traces linked to the evidence each agent was given",
      "A clear line between observed fact and model inference",
      "Policy controls and an audit trail for regulated work in finance, law and medicine",
    ],
    audience:
      "Organisations that must be able to explain an AI system's decisions to a regulator, a client or themselves.",
    action: { label: "Talk to us about a pilot", href: "/partners#pilot-partners" },
  },
  {
    id: "open-research",
    name: "Open research tools",
    status: "Available",
    statusNote: "Open on GitHub",
    summary:
      "The data pipelines behind our published research, released so that every figure can be traced and rerun.",
    description:
      "We publish the analysis behind our posts. The first release is a pipeline that classifies software-engineering job postings by what they ask for, with every rule in one configuration file and a hash of every input recorded in the output.",
    points: [
      "Deterministic: the same inputs and rules give the same records",
      "Each result states its own method and can be checked against the raw rows",
      "Adaptable to other datasets and requirements by editing one file",
    ],
    audience: "Researchers, analysts and anyone who wants to check our numbers.",
    action: {
      label: "View the job-analysis repository",
      href: "https://github.com/Xylont/2026-Software-Engineering-Job-Analysis",
    },
  },
] as const satisfies readonly Product[];

export const ROADMAP = [
  {
    stage: "Now",
    title: "The first product's MVP: comprehension and controlled change, for Python",
    items: [
      "Import a repository and browse it by level",
      "Hierarchy and dependency views linked to source",
      "Inferred component groupings you can correct",
      "Rename and move as reviewable refactorings",
      "Grounded explanations and scoped, statically validated changes",
    ],
  },
  {
    stage: "Next",
    title: "Deeper analysis, then execution",
    items: [
      "Call and reference views, with incremental re-indexing",
      "Run and test inside an isolated sandbox",
      "Debugging from the canvas: a breakpoint on a node is a breakpoint on the line",
    ],
  },
  {
    stage: "Later",
    title: "More languages, then further observability systems",
    items: [
      "TypeScript and JavaScript, then C, C++ and Rust",
      "New projects designed model-first from a brief",
      "Agent traces and policy controls for regulated sectors",
    ],
  },
] as const;
