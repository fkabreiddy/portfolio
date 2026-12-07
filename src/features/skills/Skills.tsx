import { skills } from "./skills.data";

import { Section } from "@/components/ui/Section";

export function Skills() {
  return (
    <Section id="skills" title="My Skills">
      <ul className="flex w-[90%] flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {skills.map((skill) => (
          <li key={skill} className="text-nowrap">
            [{skill}]
          </li>
        ))}
      </ul>
    </Section>
  );
}
