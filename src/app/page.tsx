'use client';

import { useState } from 'react';
import { PortfolioForm } from '@/components/portfolio-form';
import { PortfolioDisplay } from '@/components/portfolio-display';
import { AnimatePresence, motion } from 'framer-motion';

export default function Home() {
  const [portfolioHtml, setPortfolioHtml] = useState<string | null>(null);

  const handleReset = () => {
    setPortfolioHtml(null);
  };

  return (
    <main className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 overflow-hidden relative">
      <AnimatePresence>
        {portfolioHtml ? (
          <motion.div
            key="display"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            <PortfolioDisplay htmlContent={portfolioHtml} onReset={handleReset} />
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
             <PortfolioForm setPortfolioHtml={setPortfolioHtml} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
