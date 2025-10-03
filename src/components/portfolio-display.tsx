'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw } from 'lucide-react';

type PortfolioDisplayProps = {
  content: string;
  onReset: () => void;
};

export function PortfolioDisplay({ content, onReset }: PortfolioDisplayProps) {
  return (
    <Card className="w-full max-w-4xl bg-card/80 backdrop-blur-sm shadow-2xl">
        <CardHeader>
            <CardTitle>Your Generated Proposal</CardTitle>
            <CardDescription>Here is a sample proposal based on your skills.</CardDescription>
        </CardHeader>
        <CardContent>
            <div
                className="prose prose-invert max-w-none rounded-md border border-input bg-background/50 p-6 text-sm text-foreground"
                style={{ whiteSpace: 'pre-wrap' }}
            >
                {content}
            </div>
        </CardContent>
        <CardFooter>
            <Button onClick={onReset}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Generate Another
            </Button>
        </CardFooter>
    </Card>
  );
}
