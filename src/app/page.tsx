'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { PortfolioDisplay } from '@/components/portfolio-display';
import { PortfolioForm } from '@/components/portfolio-form';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [portfolioContent, setPortfolioContent] = useState<string | null>(null);

  const handleReset = () => {
    setPortfolioContent(null);
  };

  return (
    <main className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 overflow-auto relative">
      <AnimatePresence mode="wait">
        {portfolioContent ? (
          <motion.div
            key="display"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-4xl"
          >
            <PortfolioDisplay content={portfolioContent} onReset={handleReset} />
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
             <PortfolioForm setPortfolioHtml={setPortfolioContent} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
