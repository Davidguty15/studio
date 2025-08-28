"use server";

import { suggestSkills } from "@/ai/flows/suggest-skills";
import { z } from "zod";

const FormSchema = z.object({
  jobRoles: z.string(),
  education: z.string(),
});

type State = {
  message: string;
  suggestions: string[];
  error: boolean;
};

export async function getSkillSuggestions(
  prevState: State,
  formData: FormData
): Promise<State> {
  try {
    const parsed = FormSchema.safeParse({
      jobRoles: formData.get("jobRoles"),
      education: formData.get("education"),
    });

    if (!parsed.success) {
      return {
        message: "Datos de entrada no válidos.",
        suggestions: [],
        error: true,
      };
    }

    const jobRolesArray = parsed.data.jobRoles
      .split("\n")
      .filter((r) => r.trim() !== "");
    const educationArray = parsed.data.education
      .split("\n")
      .filter((e) => e.trim() !== "");

    if (jobRolesArray.length === 0 && educationArray.length === 0) {
      return {
        message:
          "Por favor, proporciona al menos un puesto de trabajo o un título educativo.",
        suggestions: [],
        error: true,
      };
    }

    const result = await suggestSkills({
      jobRoles: jobRolesArray,
      education: educationArray,
    });

    if (!result.suggestedSkills || result.suggestedSkills.length === 0) {
      return {
        message: "No se pudieron generar sugerencias. Inténtalo de nuevo con más detalles.",
        suggestions: [],
        error: false, // Not a system error
      };
    }

    return {
      message: "¡Sugerencias generadas con éxito!",
      suggestions: result.suggestedSkills,
      error: false,
    };
  } catch (e) {
    console.error(e);
    return {
      message: "Ocurrió un error en el servidor. Por favor, inténtalo de nuevo más tarde.",
      suggestions: [],
      error: true,
    };
  }
}
