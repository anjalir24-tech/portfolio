import type { Project } from "../types";

export const adoption: Project = {
  title: "From AI pilots to daily use",
  discipline: "AI adoption",
  context: "A service team had access to an AI assistant, but most staff stopped using it after training.",
  role: "Adoption lead for a twelve-week pilot",
  actions: [
    "Observed support calls to identify where drafting took the most time.",
    "Tested reusable prompts with a small team and set up weekly peer reviews.",
  ],
  result: "Weekly use grew from 18% to 72% of pilot participants.",
  visual: { metric: "72%", label: "Weekly adoption", series: [18, 24, 22, 36, 32, 39, 55, 58, 56, 65, 67, 72] },
};
