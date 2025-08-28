import { Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section } from "./Section";
import { SkillsSuggester } from "./SkillsSuggester";

type SkillsProps = {
  data: string[];
  jobRoles: string[];
  education: string[];
};

export function Skills({ data, jobRoles, education }: SkillsProps) {
  return (
    <Section id="skills" title="Habilidades" icon={<Wrench size={24} />}>
      <div className="flex flex-wrap gap-2">
        {data.map((skill) => (
          <Badge
            key={skill}
            variant="secondary"
            className="px-4 py-2 text-base font-medium"
          >
            {skill}
          </Badge>
        ))}
      </div>
      <div className="no-print mt-12 text-center">
        <SkillsSuggester jobRoles={jobRoles} education={education} />
      </div>
    </Section>
  );
}
