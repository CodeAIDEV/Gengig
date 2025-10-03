"use server";

import { generateFreelancingPortfolio, GenerateFreelancingPortfolioInput } from "@/ai/flows/generate-freelancing-portfolio";
import { z } from "zod";

const actionSchema = z.object({
    fullName: z.string(),
    isLegalToFreelance: z.boolean(),
    age: z.number(),
    skills: z.string(),
    yearsOfExperience: z.number(),
    skillLevel: z.string(),
    photoDataUri: z.string(),
});

export async function createPortfolioAction(
  data: GenerateFreelancingPortfolioInput
) {
  try {
    const validatedData = actionSchema.parse(data);
    const result = await generateFreelancingPortfolio(validatedData);
    return { success: true, data: result.portfolioContent };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
    return { success: false, error: errorMessage };
  }
}
