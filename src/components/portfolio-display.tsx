'use client';

import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

type PortfolioDisplayProps = {
  htmlContent: string;
  onReset: () => void;
};

export function PortfolioDisplay({ htmlContent, onReset }: PortfolioDisplayProps) {
  return (
    <div className="fixed inset-0 z-50 bg-background w-full h-full">
      <iframe
        srcDoc={htmlContent}
        title="Generated Portfolio"
        className="w-full h-full border-0"
        sandbox="allow-scripts"
      />
      <Button
        variant="ghost"
        size="icon"
        onClick={onReset}
        className="absolute top-4 right-4 z-10 rounded-full bg-background/30 hover:bg-background/70 backdrop-blur-sm transition-colors"
        aria-label="Close portfolio and start over"
      >
        <X className="h-6 w-6 text-foreground" />
      </Button>
    </div>
  );
}
