'use client';

type PortfolioDisplayProps = {
  htmlContent: string;
};

export function PortfolioDisplay({ htmlContent }: PortfolioDisplayProps) {
  return (
    <div
      className="w-full h-full"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
}
