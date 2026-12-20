import { Check } from "lucide-react";
import type { ProcessStage } from "@/data/site";

interface ProcessTimelineProps {
  stages: ProcessStage[];
  className?: string;
}

/**
 * Four-stage delivery process. A connected timeline on desktop, a simple
 * stacked sequence on mobile; each stage states what you receive and how it
 * reduces risk.
 */
export function ProcessTimeline({ stages, className }: ProcessTimelineProps) {
  return (
    <ol className={className ? `grid gap-10 lg:grid-cols-4 lg:gap-8 ${className}` : "grid gap-10 lg:grid-cols-4 lg:gap-8"}>
      {stages.map((stage, index) => (
        <li key={stage.number} className="relative pl-0">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-sm font-semibold text-white ring-1 ring-white/20">
              {stage.number}
            </span>
            {index < stages.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden h-px flex-1 bg-white/[0.15] lg:block"
              />
            )}
          </div>
          <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-white">
            {stage.title}
          </h3>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-inverse-muted">
            {stage.whatHappens}
          </p>
          <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
            <div className="flex items-start gap-2.5">
              <Check className="mt-1 h-4 w-4 shrink-0 text-[#B9A3FF]" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-white">
                <span className="font-semibold">You receive:</span>{" "}
                <span className="text-white/80">{stage.youReceive}</span>
              </p>
            </div>
            <p className="text-sm leading-relaxed text-content-inverse-muted">
              <span className="font-semibold text-white/[0.85]">Why it helps:</span>{" "}
              {stage.reducesUncertainty}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
