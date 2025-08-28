import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  className?: string;
  children: ReactNode;
  title: string;
  icon: ReactNode;
};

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
