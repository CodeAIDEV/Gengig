'use server';

/**
 * @fileOverview A freelancing proposal generation AI agent.
 *
 * - generateFreelancingPortfolio - A function that generates a freelancing proposal.
 * - GenerateFreelancingPortfolioInput - The input type for the generateFreelancingPortfolio function.
 * - GenerateFreelancingPortfolioOutput - The return type for the generateFreelancingPortfolio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFreelancingPortfolioInputSchema = z.object({
  fullName: z.string().describe('The full name of the user.'),
  isLegalToFreelance: z
    .boolean()
    .describe('Whether or not it is legal for the user to freelance in their country.'),
  age: z.number().describe('The age of the user.'),
  skills: z.string().describe('The skills of the user.'),
  yearsOfExperience: z.number().describe('The number of years of experience the user has.'),
  skillLevel: z.string().describe('The skill level of the user (e.g., beginner, intermediate, expert).'),
  photoDataUri: z
    .string()
    .describe(
      "A photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateFreelancingPortfolioInput = z.infer<typeof GenerateFreelancingPortfolioInputSchema>;

const GenerateFreelancingPortfolioOutputSchema = z.object({
  proposalText: z
    .string()
    .describe('The generated proposal text for a freelancing job.'),
});
export type GenerateFreelancingPortfolioOutput = z.infer<typeof GenerateFreelancingPortfolioOutputSchema>;

export async function generateFreelancingPortfolio(
  input: GenerateFreelancingPortfolioInput
): Promise<GenerateFreelancingPortfolioOutput> {
  return generateFreelancingPortfolioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFreelancingPortfolioPrompt',
  input: {schema: GenerateFreelancingPortfolioInputSchema},
  output: {schema: GenerateFreelancingPortfolioOutputSchema},
  prompt: `You are an expert freelancer who writes compelling job proposals on platforms like Upwork.

You will use the following information about a freelancer to write a proposal for a generic but relevant job posting.

Freelancer Details:
- Full Name: {{{fullName}}}
- Skills: {{{skills}}}
- Years of Experience: {{{yearsOfExperience}}}
- Skill Level: {{{skillLevel}}}

Instructions:
1.  Generate a compelling proposal in the style of a top-rated Upwork freelancer.
2.  The proposal should be for a hypothetical, but realistic, project that matches the freelancer's skills. For example, if the skills are in 'React and UI/UX', the proposal could be for a 'Modern Web App UI Development' project.
3.  The tone should be professional, confident, and persuasive.
4.  The output should be plain text only. Do NOT use any HTML or Markdown.
5.  Structure the proposal with a greeting, an introduction that shows you understand the (hypothetical) client's needs, a section highlighting your relevant skills and experience, and a strong call to action.
`,
});

const generateFreelancingPortfolioFlow = ai.defineFlow(
  {
    name: 'generateFreelancingPortfolioFlow',
    inputSchema: GenerateFreelancingPortfolioInputSchema,
    outputSchema: GenerateFreelancingPortfolioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
