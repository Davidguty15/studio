/**
 * @file src/components/resume/Header.tsx
 * @description This component renders the header of the resume, including personal
 * information, social links, and a download button.
 * It's a Client Component because it uses the `window.print()` browser API.
 */
"use client";

import Image from "next/image";
import {
  FileDown,
  Github,
  Globe,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

/**
 * Props for the Header component.
 */
type HeaderProps = {
  data: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    avatar: string;
    dataAiHint: string;
    summary: string;
    socials: {
      linkedin: string;
      github: string;
      website: string;
    };
  };
};

/**
 * Renders the resume header.
 * @param {HeaderProps} props The props for the component.
 * @returns {JSX.Element} The rendered header.
 */
export function Header({ data }: HeaderProps) {
  /**
   * Handles the print action when the download button is clicked.
   */
  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="flex flex-col gap-8">
      <div className="flex flex-col items-start gap-8 sm:flex-row">
        <Avatar className="h-32 w-32">
          <AvatarImage
            src={data.avatar}
            alt={data.name}
            data-ai-hint={data.dataAiHint}
          />
          <AvatarFallback>{data.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {data.name}
          </h1>
          <p className="mt-2 text-xl text-muted-foreground">{data.title}</p>
          {/* Contact Information */}
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a
              href={`mailto:${data.email}`}
              className="flex items-center gap-2 hover:text-primary"
            >
              <Mail size={16} />
              {data.email}
            </a>
            <a
              href={`tel:${data.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 hover:text-primary"
            >
              <Phone size={16} />
              {data.phone}
            </a>
          </div>
          {/* Professional Summary */}
          <p className="mt-4 text-base text-muted-foreground">{data.summary}</p>
        </div>
      </div>
      {/* Action buttons (socials and download) */}
      <div className="no-print flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <Button asChild variant="outline" size="icon">
            <a href={data.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github />
            </a>
          </Button>
          <Button asChild variant="outline" size="icon">
            <a href={data.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
          </Button>
          <Button asChild variant="outline" size="icon">
            <a href={data.socials.website} target="_blank" rel="noopener noreferrer" aria-label="Website">
              <Globe />
            </a>
          </Button>
        </div>
        <Button onClick={handlePrint}>
          <FileDown className="mr-2 h-4 w-4" />
          Descargar PDF
        </Button>
      </div>
    </header>
  );
}
