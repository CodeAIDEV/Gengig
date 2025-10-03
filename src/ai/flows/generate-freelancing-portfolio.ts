'use server';

/**
 * @fileOverview A freelancing portfolio generation AI agent.
 *
 * - generateFreelancingPortfolio - A function that generates a freelancing portfolio.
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
  portfolioContent: z
    .string()
    .describe('The generated HTML content for the freelancing portfolio.'),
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
  prompt: `You are an expert web designer specializing in creating freelancing portfolios.

You will use the following information to generate a visually appealing and professional-looking freelancing portfolio in HTML format. The portfolio should be full-screen landscape and should adapt to various screen sizes without scrolling.

Full Name: {{{fullName}}}
Legality to Freelance: {{#if isLegalToFreelance}}Yes{{else}}No{{/if}}
Age: {{{age}}}
Skills: {{{skills}}}
Years of Experience: {{{yearsOfExperience}}}
Skill Level: {{{skillLevel}}}
Profile Picture: {{media url=photoDataUri}}

Instructions:

1.  Use dark cyan (#4db6ac) as the primary color, dark bottle green (#003300) as the background color, and purple (#ab47bc) as the accent color.
2.  Use 'Belleza' (sans-serif) for headlines and 'Alegreya' (serif) for body text.
3.  Create a grid-based layout for consistent spacing and alignment.
4.  Use simple, outline-style icons to represent different skills and areas of expertise.
5.  Implement subtle transition animations when displaying the portfolio.

Your response should be a complete HTML document, including the <html>, <head>, and <body> tags.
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
