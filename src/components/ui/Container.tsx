import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  as?: ElementType;
  size?: "default" | "wide" | "narrow";
  className?: string;
  children: ReactNode;
}

/** Shared horizontal rhythm: ~1240px max width, widens to 1400px where requested. */
export function Container({
  as: Tag = "div",
  size = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        size === "wide" && "max-w-[1400px]",
        size === "default" && "max-w-[1240px]",
        size === "narrow" && "max-w-3xl",
        className
      )}
    >
      {children}
    </Tag>
  );
}
