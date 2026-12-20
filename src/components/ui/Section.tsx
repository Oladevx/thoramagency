import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  as?: ElementType;
  id?: string;
  tone?: "white" | "secondary" | "dark" | "brand" | "accent";
  size?: "default" | "tight" | "loose";
  className?: string;
  containerClassName?: string;
  containerSize?: "default" | "wide" | "narrow";
  "aria-labelledby"?: string;
  children: ReactNode;
}

const toneClasses: Record<NonNullable<SectionProps["tone"]>, string> = {
  white: "bg-surface text-content",
  secondary: "bg-surface-secondary text-content",
  dark: "surface-dark",
  brand: "bg-brand-soft text-content",
  accent: "bg-accent-soft text-content",
};

const sizeClasses: Record<NonNullable<SectionProps["size"]>, string> = {
  default: "section-y",
  tight: "section-y-tight",
  loose: "section-y-loose",
};

/**
 * Section wrapper with consistent vertical rhythm and a single centred container.
 * Dark sections get the `.surface-dark` class so focus rings and eyebrow colours adapt.
 */
export function Section({
  as: Tag = "section",
  id,
  tone = "white",
  size = "default",
  className,
  containerClassName,
  containerSize = "default",
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(toneClasses[tone], sizeClasses[size], className)}
      {...rest}
    >
      <div
        className={cn(
          "mx-auto w-full px-5 sm:px-8",
          containerSize === "wide" && "max-w-[1400px]",
          containerSize === "default" && "max-w-[1240px]",
          containerSize === "narrow" && "max-w-3xl",
          containerClassName
        )}
      >
        {children}
      </div>
    </Tag>
  );
}
