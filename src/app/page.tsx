'use client';

import { useState, useEffect } from 'react';
import { PortfolioDisplay } from '@/components/portfolio-display';
import { createPortfolioAction } from '@/app/actions';
import { LoaderCircle } from 'lucide-react';
import { GenerateFreelancingPortfolioInput } from '@/ai/flows/generate-freelancing-portfolio';

const placeholderInput: Omit<GenerateFreelancingPortfolioInput, 'photoDataUri'> = {
  fullName: 'Alex Doe',
  isLegalToFreelance: true,
  age: 28,
  skills: 'Frontend Development, UI/UX Design, React, Next.js',
  yearsOfExperience: 5,
  skillLevel: 'expert',
};

export default function Home() {
  const [portfolioHtml, setPortfolioHtml] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const generatePortfolio = async () => {
      try {
        const response = await fetch('https://picsum.photos/seed/1/600/400');
        const blob = await response.blob();
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = async () => {
          const base64data = reader.result;
          const result = await createPortfolioAction({
            ...placeholderInput,
            photoDataUri: base64data as string,
          });

          if (result.success && result.data) {
            setPortfolioHtml(result.data);
          } else {
            setError(result.error || 'Failed to generate portfolio.');
          }
          setLoading(false);
        };
      } catch (e) {
        setError('An unexpected error occurred.');
        setLoading(false);
      }
    };

    generatePortfolio();
  }, []);

  return (
    <main className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 overflow-auto relative">
      {loading && (
        <div className="flex items-center gap-2 text-foreground">
          <LoaderCircle className="h-6 w-6 animate-spin" />
          <p className="text-lg">Generating portfolio...</p>
        </div>
      )}
      {error && <p className="text-destructive">{error}</p>}
      {portfolioHtml && <PortfolioDisplay htmlContent={portfolioHtml} />}
    </main>
  );
}
