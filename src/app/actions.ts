"use server";

import { generateFreelancingPortfolio, GenerateFreelancingPortfolioInput } from "@/ai/flows/generate-freelancing-portfolio";
import { portfolioSchema } from "@/lib/types";

export async function createPortfolioAction(
  data: GenerateFreelancingPortfolioInput & { photo: any }
) {
  try {
    const { photo, ...rest } = data;
    const validatedData = portfolioSchema.omit({ photo: true }).parse(rest);
    const result = await generateFreelancingPortfolio(validatedData);
    return { success: true, data: result.portfolioContent };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
    return { success: false, error: errorMessage };
  }
}
