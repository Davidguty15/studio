// This file uses server-side code.
'use server';

/**
 * @fileOverview An AI-powered skill suggestion tool for resumes.
 *
 * - suggestSkills - A function that suggests relevant skills based on job roles and education.
 * - SuggestSkillsInput - The input type for the suggestSkills function.
 * - SuggestSkillsOutput - The return type for the suggestSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSkillsInputSchema = z.object({
  jobRoles: z.array(
    z.string().describe('Previous job roles of the user.')
  ).describe('A list of previous job roles'),
  education: z.array(
    z.string().describe('Educational qualifications of the user.')
  ).describe('A list of educational qualifications'),
});
export type SuggestSkillsInput = z.infer<typeof SuggestSkillsInputSchema>;

const SuggestSkillsOutputSchema = z.object({
  suggestedSkills: z.array(
    z.string().describe('Skills suggested by the AI.')
  ).describe('A list of skills suggested based on the input.'),
});
export type SuggestSkillsOutput = z.infer<typeof SuggestSkillsOutputSchema>;

export async function suggestSkills(input: SuggestSkillsInput): Promise<SuggestSkillsOutput> {
  return suggestSkillsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSkillsPrompt',
  input: {schema: SuggestSkillsInputSchema},
  output: {schema: SuggestSkillsOutputSchema},
  prompt: `You are an AI resume assistant that will suggest relevant skills to add to a user's resume based on their previous job roles and education.

  Consider both hard and soft skills. Suggest skills that are relevant to the provided job roles and education. Provide 5-10 skills.

  Job Roles:
  {{#each jobRoles}}
  - {{{this}}}
  {{/each}}

  Education:
  {{#each education}}
  - {{{this}}}
  {{/each}}

  Skills should be professional and appropriate for a resume. Exclude skills already mentioned in the job roles or education sections.
  Output the skills in a JSON format.
  `,
});

const suggestSkillsFlow = ai.defineFlow(
  {
    name: 'suggestSkillsFlow',
    inputSchema: SuggestSkillsInputSchema,
    outputSchema: SuggestSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
