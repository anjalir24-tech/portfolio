import { Plus } from "lucide-react";
import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <div>
      {experience.map((job, index) => (
        <details key={job.title} className="job row" open={index === 0}>
          <summary className="flex cursor-pointer justify-between gap-4">
            <div>
              <span className="eyebrow">{job.period}</span>
              <h3>{job.title}</h3>
              <p className="muted">{job.organization}</p>
            </div>
            <span className="round"><Plus size={18} /></span>
          </summary>
          <ul className="job-copy prose list-disc pl-5">
            {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </details>
      ))}
    </div>
  );
}
