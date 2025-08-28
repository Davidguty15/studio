import { Briefcase } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "./Section";

type ExperienceProps = {
  data: {
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string[];
  }[];
};

export function Experience({ data }: ExperienceProps) {
  return (
    <Section id="experience" title="Experiencia Laboral" icon={<Briefcase size={24} />}>
      <div className="relative flex flex-col gap-8 before:absolute before:left-[1.4rem] before:top-4 before:h-full before:w-px before:bg-border">
        {data.map((job, index) => (
          <Card key={index} className="pl-12">
            <CardHeader>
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
