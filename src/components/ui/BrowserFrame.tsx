import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  children: ReactNode;
  /** Optional address label shown in the chrome bar (never invents a live URL). */
  label?: string;
  className?: string;
  /** Fill the frame body with a neutral backdrop behind the screenshot. */
  tone?: "neutral" | "dark" | "white";
  compact?: boolean;
}

/**
 * Restrained browser window chrome. Purely decorative so screenshots keep
 * their own contents clean; the window title bar is hidden from assistive tech.
 */
export function BrowserFrame({
  children,
  label,
  className,
  tone = "neutral",
  compact = false,
}: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-white shadow-soft-md",
        className
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "flex items-center gap-2 border-b border-line bg-[#F3F4F6] px-3.5",
          compact ? "h-8" : "h-10 sm:px-4"
        )}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB]" />
        </div>
        {label && (
          <div className="mx-auto hidden min-w-0 max-w-[60%] truncate rounded-md bg-white px-3 py-1 font-mono text-[11px] text-content-muted sm:block">
            {label}
          </div>
        )}
        <div className={cn("ml-auto sm:ml-0", label ? "sm:w-[72px]" : "ml-auto")} />
      </div>
      <div
        className={cn(
          "relative",
          tone === "neutral" && "bg-[#F3F4F6]",
          tone === "dark" && "bg-[#18181B]",
          tone === "white" && "bg-white"
        )}
      >
        {children}
      </div>
    </div>
  );
}
