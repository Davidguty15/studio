/**
 * @file src/components/resume/SkillsSuggester.tsx
 * @description A client component that provides a UI for getting AI-powered skill suggestions.
 * It uses a server action to call a Genkit flow.
 */
"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { Copy, Lightbulb, LoaderCircle } from "lucide-react";

import { getSkillSuggestions } from "@/app/actions/resume";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

/**
 * Props for the SkillsSuggester component.
 */
type SkillsSuggesterProps = {
  jobRoles: string[];
  education: string[];
};

/**
 * A submit button that shows a loading state.
 * @returns {JSX.Element} The rendered submit button.
 */
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Lightbulb className="mr-2 h-4 w-4" />
      )}
      Sugerir Habilidades
    </Button>
  );
}

/**
 * Renders a dialog to get AI skill suggestions.
 * @param {SkillsSuggesterProps} props The props for the component.
 * @returns {JSX.Element} The rendered dialog component.
 */
export function SkillsSuggester({
  jobRoles,
  education,
}: SkillsSuggesterProps) {
  const initialState = { message: "", suggestions: [], error: false };
  const [state, formAction] = useFormState(getSkillSuggestions, initialState);
  const { toast } = useToast();

  const [copiedSkill, setCopiedSkill] = useState<string | null>(null);

  /**
   * Copies a skill to the clipboard and shows a toast notification.
   * @param {string} skill The skill to copy.
   */
  const handleCopy = (skill: string) => {
    navigator.clipboard.writeText(skill);
    setCopiedSkill(skill);
    toast({
      title: "Copiado",
      description: `"${skill}" ha sido copiado al portapapeles.`,
    });
    setTimeout(() => setCopiedSkill(null), 2000);
  };

  // Effect to show a toast message on error
  useEffect(() => {
    if (state.message && state.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Lightbulb className="mr-2 h-4 w-4" />
          Obtener Sugerencias con IA
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Sugeridor de Habilidades con IA</DialogTitle>
          <DialogDescription>
            Obtén sugerencias de habilidades basadas en tu experiencia laboral y
            educación para mejorar tu currículum.
          </DialogDescription>
        </DialogHeader>
        <form action={formAction} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <FormLabel htmlFor="jobRoles">Puestos de Trabajo</FormLabel>
              <Textarea
                id="jobRoles"
                name="jobRoles"
                rows={5}
                defaultValue={jobRoles.join("\n")}
              />
               <p className="text-sm text-muted-foreground">Añade un puesto por línea.</p>
            </div>
            <div className="space-y-2">
              <FormLabel htmlFor="education">Educación</FormLabel>
              <Textarea
                id="education"
                name="education"
                rows={5}
                defaultValue={education.join("\n")}
              />
              <p className="text-sm text-muted-foreground">Añade un título por línea.</p>
            </div>
          </div>
          <SubmitButton />
        </form>

        {/* Display suggested skills */}
        {state.suggestions.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold">Habilidades Sugeridas:</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {state.suggestions.map((skill) => (
                <Badge
                  key={skill}
                  variant="default"
                  className="cursor-pointer px-3 py-1 text-sm group"
                  onClick={() => handleCopy(skill)}
                >
                  {skill}
                  <Copy
                    className={`ml-2 h-3 w-3 transition-opacity ${
                      copiedSkill === skill ? "opacity-100" : "opacity-0"
                    } group-hover:opacity-100`}
                  />
                </Badge>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Haz clic en una habilidad para copiarla.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
