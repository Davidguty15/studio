/**
 * @file src/components/resume/Experience.tsx
 * @description This component renders the work experience section of the resume.
 * It displays a timeline of jobs with company, title, dates, and a description of responsibilities.
 */
import { Briefcase } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "./Section";

/**
 * Props for the Experience component.
 */
type ExperienceProps = {
  data: {
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string[];
  }[];
};

/**
 * Renders the work experience section as a timeline.
 * @param {ExperienceProps} props The props for the component.
 * @returns {JSX.Element} The rendered experience section.
 */
export function Experience({ data }: ExperienceProps) {
  return (
    <Section id="experience" title="Experiencia Laboral" icon={<Briefcase size={24} />}>
      {/* Timeline container with a vertical line */}
      <div className="relative flex flex-col gap-8 before:absolute before:left-[1.4rem] before:top-4 before:h-full before:w-px before:bg-border">
        {data.map((job, index) => (
          <Card key={index} className="pl-12">
            <CardHeader>
              {/* Timeline icon */}
              <div className="absolute left-0 top-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground">
                  <Briefcase size={20} />
                </div>
              </div>
              <div className="flex justify-between">
                <CardTitle className="text-xl">{job.title}</CardTitle>
                <div className="text-sm text-muted-foreground">
                  {job.startDate} - {job.endDate}
                </div>
              </div>
              <p className="font-semibold text-muted-foreground">{job.company}</p>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                {job.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
