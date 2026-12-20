import type { ShowcaseItem } from "@/data/showcase";
import { BrowserFrame } from "./BrowserFrame";
import { SolutionIllustration } from "../illustrations/SolutionIllustration";
import { cn } from "@/lib/utils";

interface ProductPreviewProps {
  item: ShowcaseItem;
  /** Mark the first hero image as the LCP candidate (eager + high priority). */
  priority?: boolean;
  className?: string;
}

/**
 * Renders the visual preview for a showcase entry: real screenshots inside
 * restrained browser chrome, or a clearly illustrative workflow diagram when
 * no approved screenshot exists.
 */
export function ProductPreview({ item, priority = false, className }: ProductPreviewProps) {
  const image = item.images[0];

  if (item.visual === "lead-routing" || !image) {
    return (
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-line bg-white shadow-soft-md",
          className
        )}
      >
        <SolutionIllustration type="lead-routing" />
      </div>
    );
  }

  return (
    <BrowserFrame label={`${item.name} · product preview`} className={className}>
      <div className="p-1.5 sm:p-2.5">
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className="block h-auto w-full rounded-lg"
        />
      </div>
    </BrowserFrame>
  );
}
