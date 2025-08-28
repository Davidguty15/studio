/**
 * @file src/components/resume/Education.tsx
 * @description This component renders the education section of the resume.
 * It displays a list of educational qualifications with institution, degree, and dates.
 */
import { GraduationCap } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "./Section";

/**
 * Props for the Education component.
 */
type EducationProps = {
  data: {
    institution: string;
    degree: string;
    startDate: string;
    endDate: string;
  }[];
};

/**
 * Renders the education section of the resume.
 * @param {EducationProps} props The props for the component.
 * @returns {JSX.Element} The rendered education section.
 */
export function Education({ data }: EducationProps) {
  return (
    <Section id="education" title="Educación" icon={<GraduationCap size={24} />}>
      <div className="space-y-6">
        {data.map((edu, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="text-xl">{edu.institution}</CardTitle>
                  <p className="text-muted-foreground">{edu.degree}</p>
                </div>
                <div className="text-sm text-muted-foreground">
                  {edu.startDate} - {edu.endDate}
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
}
