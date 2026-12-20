import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Stagger delay in milliseconds (applied via CSS custom property). */
  delay?: number;
}

/**
 * Progressive reveal with zero JavaScript. Content is fully visible by
 * default; when the browser supports scroll-driven animations and the visitor
 * has not requested reduced motion, it animates in once as it enters view.
 * Nothing is ever left hidden if animations are unavailable.
 */
export function ScrollReveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
}: ScrollRevealProps) {
  return (
    <Tag
      className={cn("reveal", className)}
      style={delay ? ({ animationDelay: `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
