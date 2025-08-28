import { Education } from "@/components/resume/Education";
import { Experience } from "@/components/resume/Experience";
import { Header } from "@/components/resume/Header";
import { Projects } from "@/components/resume/Projects";
import { Skills } from "@/components/resume/Skills";
import { resumeData } from "@/lib/resume-data";

export default function Home() {
  const { personalInfo, experience, education, skills, projects } = resumeData;

  const jobRolesForAI = experience.map(
    (job) => `${job.title} at ${job.company}`
  );
  const educationForAI = education.map(
    (edu) => `${edu.degree} from ${edu.institution}`
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="print-container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div style={{ animationDelay: '0.1s' }} className="animate-fade-in-up">
          <Header data={personalInfo} />
        </div>
        <main className="mt-12">
          <div style={{ animationDelay: '0.2s' }} className="animate-fade-in-up">
            <Experience data={experience} />
          </div>
          <div style={{ animationDelay: '0.3s' }} className="animate-fade-in-up">
            <Education data={education} />
          </div>
          <div style={{ animationDelay: '0.4s' }} className="animate-fade-in-up">
            <Skills data={skills} jobRoles={jobRolesForAI} education={educationForAI} />
          </div>
          <div style={{ animationDelay: '0.5s' }} className="animate-fade-in-up">
            <Projects data={projects} />
          </div>
        </main>
      </div>
    </div>
  );
}
