'use server';

import {
  generateFreelancingPortfolio,
  GenerateFreelancingPortfolioInput,
} from '@/ai/flows/generate-freelancing-portfolio';

export async function createPortfolioAction(
  data: GenerateFreelancingPortfolioInput
) {
  try {
    const result = await generateFreelancingPortfolio(data);
    return { success: true, data: result.portfolioContent };
  } catch (error) {
    console.error(error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { success: false, error: errorMessage };
  }
}
