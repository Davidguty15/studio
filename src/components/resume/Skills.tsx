/**
 * @file src/components/resume/Skills.tsx
 * @description This component renders the skills section of the resume.
 * It displays a list of skills as badges and includes the AI-powered SkillsSuggester.
 */
import { Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section } from "./Section";
import { SkillsSuggester } from "./SkillsSuggester";

/**
 * Props for the Skills component.
 */
type SkillsProps = {
  data: string[];
  jobRoles: string[];
  education: string[];
};

/**
 * Renders the skills section.
 * @param {SkillsProps} props The props for the component.
 * @returns {JSX.Element} The rendered skills section.
 */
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
      {/* The AI Skill Suggester component is only visible on screen, not on print */}
      <div className="no-print mt-12 text-center">
        <SkillsSuggester jobRoles={jobRoles} education={education} />
      </div>
    </Section>
  );
}
