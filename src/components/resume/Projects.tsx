/**
 * @file src/components/resume/Projects.tsx
 * @description This component renders the projects section of the resume.
 * It displays a grid of project cards, each with an image, title, description, technologies, and a link.
 */
import Image from "next/image";
import { Code, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "./Section";

/**
 * Props for the Projects component.
 */
type ProjectsProps = {
  data: {
    title: string;
    description: string;
    technologies: string[];
    link: string;
    image: string;
    dataAiHint: string;
  }[];
};

/**
 * Renders the projects section with a grid of cards.
 * @param {ProjectsProps} props The props for the component.
 * @returns {JSX.Element} The rendered projects section.
 */
export function Projects({ data }: ProjectsProps) {
  return (
    <Section id="projects" title="Proyectos" icon={<Code size={24} />}>
      <div className="grid gap-8 md:grid-cols-2">
        {data.map((project, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <div className="relative h-48 w-full overflow-hidden rounded-lg">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  data-ai-hint={project.dataAiHint}
                />
              </div>
              <CardTitle className="mt-4 text-xl">{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:underline"
              >
                Ver Código Fuente <ExternalLink size={16} />
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
