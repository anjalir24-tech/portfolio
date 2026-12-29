import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { CaseStudy } from "@/components/ui/CaseStudy";

function Chart({ visual, index }: { visual: Project["visual"]; index: number }) {
  const { series } = visual;
  const max = Math.max(1, ...series);
  const points = series.map((value, i) =>
    `${(i * 360) / (series.length - 1)},${110 - (value * 98) / max}`
  ).join(" ");
  return (
    <div className="chart">
      <div className="flex justify-between items-start">
        <span className="metric">{visual.metric}</span>
        <span className="eyebrow">0{index + 1}</span>
      </div>
      <span className="metric-label">{visual.label}</span>
      <svg viewBox="0 0 360 120" aria-hidden="true">
        <defs>
          <linearGradient id={`chart-${index}`} x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".32" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 22H360M0 62H360M0 102H360" stroke="currentColor" opacity=".18" strokeDasharray="3 4" />
        <polygon points={`0,120 ${points} 360,120`} fill={`url(#chart-${index})`} />
        <polyline pathLength="1" points={points} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <div className="projects-grid grid gap-5 md:grid-cols-3">
      {projects.map((project, index) => (
        <article className="project" key={project.title} data-reveal={index}>
          <Chart visual={project.visual} index={index} />
          <div className="project-copy">
            <p className="eyebrow">{project.discipline}</p>
            <h3>{project.title}</h3>
            <CaseStudy title={project.title}>
              <p className="eyebrow">{project.discipline}</p>
              <h3>{project.title}</h3>
              <dl className="prose">
                <dt>Context</dt><dd>{project.context}</dd>
                <dt>Role</dt><dd>{project.role}</dd>
                <dt>Actions</dt>
                <dd><ul className="list-disc pl-5">{project.actions.map((action) =>
                  <li key={action}>{action}</li>)}</ul></dd>
                <dt>Result</dt><dd>{project.result}</dd>
              </dl>
            </CaseStudy>
            <ArrowUpRight className="case-arrow" size={19} />
          </div>
        </article>
      ))}
    </div>
  );
}
