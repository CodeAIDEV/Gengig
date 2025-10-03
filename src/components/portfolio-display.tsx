'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw } from 'lucide-react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User } from 'lucide-react';


type PortfolioDisplayProps = {
  content: string;
  photoUri: string;
  onReset: () => void;
};

export function PortfolioDisplay({ content, photoUri, onReset }: PortfolioDisplayProps) {
  return (
    <Card className="w-full max-w-4xl bg-card/80 backdrop-blur-sm shadow-2xl">
        <CardHeader>
            <CardTitle>Your Generated Proposal</CardTitle>
            <CardDescription>Here is a sample proposal based on your skills.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row gap-8">
            <div className="flex flex-col items-center gap-4 md:w-1/4">
                <Avatar className="h-32 w-32">
                    <AvatarImage src={photoUri} alt="Profile picture" />
                    <AvatarFallback>
                        <User className="h-16 w-16 text-muted-foreground" />
                    </AvatarFallback>
                </Avatar>
            </div>
            <div
                className="prose prose-invert max-w-none rounded-md border border-input bg-background/50 p-6 text-sm text-foreground flex-1"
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
