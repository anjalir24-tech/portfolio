import { BadgeCheck } from "lucide-react";
import { certifications } from "@/content/certification";

export function CertificationSection() {
  return (
    <ul>
      {certifications.map(({ title, issuer, year }) => (
        <li className="row flex gap-4" key={title}>
          <BadgeCheck size={23} className="text-accent shrink-0" />
          <div className="mr-auto"><h3>{title}</h3><p className="muted">{issuer}</p></div>
          <span className="eyebrow">{year}</span>
        </li>
      ))}
    </ul>
  );
}
