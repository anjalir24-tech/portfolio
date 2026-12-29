export type Project = {
  title: string;
  discipline: string;
  context: string;
  role: string;
  actions: string[];
  result: string;
  visual: { metric: string; label: string; series: number[] };
};
