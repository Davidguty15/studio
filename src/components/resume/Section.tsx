/**
 * @file src/components/resume/Section.tsx
 * @description A reusable component for creating sections in the resume.
 * It provides a consistent layout with a title and an icon.
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Props for the Section component.
 */
type SectionProps = {
  id: string;
  className?: string;
  children: ReactNode;
  title: string;
  icon: ReactNode;
};

/**
 * Renders a generic section with a title and icon.
 * @param {SectionProps} props The props for the component.
 * @returns {JSX.Element} The rendered section.
 */
export function Section({
  id,
  className,
  children,
  title,
  icon,
}: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-12", className)}>
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          {icon}
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
