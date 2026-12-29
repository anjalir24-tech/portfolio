import type { Project } from "../types";

export const investment: Project = {
  title: "Rethinking investment priorities",
  discipline: "Strategy consulting",
  context: "A growing portfolio of initiatives tied up investment without a clear link to the annual strategy.",
  role: "Strategy consultant to the portfolio council",
  actions: [
    "Built a scoring model with finance and business leads to compare value, cost, and risk.",
    "Facilitated trade-off sessions and created a quarterly review process.",
  ],
  result: "The council redirected 28% of discretionary funding to its highest priorities.",
  visual: { metric: "28%", label: "Budget reallocated", series: [1, 3, 4, 4, 8, 10, 10, 13, 19, 21, 26, 28] },
};
