import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  tone?: "neutral" | "brand" | "accent" | "success" | "dark" | "outline";
  className?: string;
  /** Optional leading dot, e.g. for live product statuses. */
  dot?: boolean;
  dotClassName?: string;
}

const tones = {
  neutral: "bg-surface-secondary text-content-secondary border-line",
  brand: "bg-brand-soft text-brand-dark border-brand/[0.15]",
  accent: "bg-accent-soft text-accent-text border-accent/[0.15]",
  success: "bg-success-soft text-success border-success/[0.15]",
  dark: "bg-white/10 text-white border-white/[0.15]",
  outline: "bg-white text-content-secondary border-line-strong",
} as const;

export function Badge({
  children,
  tone = "neutral",
  className,
  dot,
  dotClassName,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold leading-none",
        tones[tone],
        className
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn("h-1.5 w-1.5 rounded-full bg-current", dotClassName)}
        />
      )}
      {children}
    </span>
  );
}
