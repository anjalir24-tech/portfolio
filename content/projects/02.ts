import type { Project } from "../types";

export const rollout: Project = {
  title: "One roadmap for six teams",
  discipline: "Program management",
  context: "Six teams were launching one platform against separate schedules. Gaps surfaced only at release time.",
  role: "Program manager for the rollout",
  actions: [
    "Mapped shared milestones and agreed on a single owner for each dependency.",
    "Replaced status meetings with a short cross-team review of unresolved decisions.",
  ],
  result: "Median time to resolve a dependency fell from ten days to four.",
  visual: { metric: "−60%", label: "Resolution time", series: [10, 9, 9, 8, 9, 6, 7, 6, 5, 5, 4, 4] },
};
