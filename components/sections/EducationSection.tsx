import { education } from "@/content/education";

export function EducationSection() {
  return (
    <ul>
      {education.map((item) => (
        <li className="row flex justify-between gap-5" key={item.degree}>
          <div><h3>{item.degree}</h3><p className="muted">{item.school}</p></div>
          <span className="eyebrow">{item.year}</span>
        </li>
      ))}
    </ul>
  );
}
