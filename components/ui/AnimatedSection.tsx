import type { PropsWithChildren } from 'react';

interface AnimatedSectionProps extends PropsWithChildren {
  className?: string;
}

export const AnimatedSection = ({ children, className }: AnimatedSectionProps) => (
  <div className={`motion-safe:animate-fade-up ${className ?? ''}`}>{children}</div>
);
