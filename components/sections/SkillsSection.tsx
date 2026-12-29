import { skills } from "@/content/skills";

export function SkillsSection() {
  return (
    <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      {skills.map(({ group, items }) => (
        <div key={group}>
          <h3>{group}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {items.map((item) => <li className="skill" key={item}>{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
