/**
 * @file src/app/actions/resume.ts
 * @description This file contains the server action for getting AI skill suggestions.
 * It validates the form data, calls the Genkit flow, and returns the state to the client component.
 */
"use server";

import { suggestSkills } from "@/ai/flows/suggest-skills";
import { z } from "zod";

/**
 * Schema for validating the form data from the skills suggester.
 */
const FormSchema = z.object({
  jobRoles: z.string(),
  education: z.string(),
});

/**
 * Defines the shape of the state object returned by the server action.
 */
type State = {
  message: string;
  suggestions: string[];
  error: boolean;
};

/**
 * A server action to get skill suggestions from the AI.
 * @param {State} prevState The previous state of the form.
 * @param {FormData} formData The form data submitted by the user.
 * @returns {Promise<State>} The new state with suggestions or an error message.
 */
export async function getSkillSuggestions(
  prevState: State,
  formData: FormData
): Promise<State> {
  try {
    // Validate the form data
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

    // Process the input strings into arrays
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

    // Call the Genkit flow to get skill suggestions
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

    // Return the successful state
    return {
      message: "¡Sugerencias generadas con éxito!",
      suggestions: result.suggestedSkills,
      error: false,
    };
  } catch (e) {
    console.error(e);
    // Return the error state
    return {
      message: "Ocurrió un error en el servidor. Por favor, inténtalo de nuevo más tarde.",
      suggestions: [],
      error: true,
    };
  }
}
