/**
 * @file src/app/page.tsx
 * @description The main page component that assembles the resume.
 * This component imports all the resume sections, retrieves the data,
 * and renders the full resume page.
 */
import { Education } from "@/components/resume/Education";
import { Experience } from "@/components/resume/Experience";
import { Header } from "@/components/resume/Header";
import { Projects } from "@/components/resume/Projects";
import { Skills } from "@/components/resume/Skills";
import { resumeData } from "@/lib/resume-data";

/**
 * The home page component.
 * @returns {JSX.Element} The rendered home page.
 */
export default function Home() {
  // Destructure resume data
  const { personalInfo, experience, education, skills, projects } = resumeData;

  // Prepare data for the AI skill suggester
  const jobRolesForAI = experience.map(
    (job) => `${job.title} at ${job.company}`
  );
  const educationForAI = education.map(
    (edu) => `${edu.degree} from ${edu.institution}`
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="print-container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header section with personal info */}
        <div style={{ animationDelay: '0.1s' }} className="animate-fade-in-up">
          <Header data={personalInfo} />
        </div>
        <main className="mt-12">
          {/* Experience section */}
          <div style={{ animationDelay: '0.2s' }} className="animate-fade-in-up">
            <Experience data={experience} />
          </div>
          {/* Education section */}
          <div style={{ animationDelay: '0.3s' }} className="animate-fade-in-up">
            <Education data={education} />
          </div>
          {/* Skills section */}
          <div style={{ animationDelay: '0.4s' }} className="animate-fade-in-up">
            <Skills data={skills} jobRoles={jobRolesForAI} education={educationForAI} />
          </div>
          {/* Projects section */}
          <div style={{ animationDelay: '0.5s' }} className="animate-fade-in-up">
            <Projects data={projects} />
          </div>
        </main>
      </div>
    </div>
  );
}
