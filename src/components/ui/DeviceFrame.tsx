import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DeviceFrameProps {
  children: ReactNode;
  className?: string;
  /** Accessible label for the framed visual. */
  label?: string;
  size?: "sm" | "md";
}

/** Minimal phone bezel used to present mobile screens. */
export function DeviceFrame({
  children,
  className,
  label,
  size = "md",
}: DeviceFrameProps) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      className={cn(
        "relative rounded-[2rem] border border-white/10 bg-[#17171A] p-2 shadow-soft-lg",
        size === "sm" ? "max-w-[220px]" : "max-w-[260px]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[14px] z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-white/25"
      />
      <div className="overflow-hidden rounded-[1.55rem] bg-white">{children}</div>
    </div>
  );
}
