import type { HTMLAttributes, ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Frosted atmospheric card surface used across portfolio chapters.
 */
export function GlassCard({ className = "", children, ...rest }: GlassCardProps) {
  return (
    <div className={`rounded-2xl desk-glass ${className}`} {...rest}>
      {children}
    </div>
  );
}
