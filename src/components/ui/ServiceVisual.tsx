import type { Service } from "@/data/services";
import { BrowserFrame } from "./BrowserFrame";
import { ServiceIllustration } from "../illustrations/ServiceIllustration";
import { cn } from "@/lib/utils";

interface ServiceVisualProps {
  service: Service;
  /** Compact browser chrome for cards; full-size chrome for hero visuals. */
  compact?: boolean;
  /** Load eagerly for above-the-fold hero visuals. */
  priority?: boolean;
  className?: string;
}

/**
 * Service visual: a real screenshot from delivered client work or a live
 * Thoram Group product inside restrained browser chrome. Falls back to the
 * custom vector illustration only where no genuine image exists yet
 * (Strategy & architecture).
 */
export function ServiceVisual({
  service,
  compact = false,
  priority = false,
  className,
}: ServiceVisualProps) {
  const image = service.image;

  if (!image) {
    return (
      <ServiceIllustration
        type={service.illustration}
        className={cn("rounded-xl", className)}
      />
    );
  }

  return (
    <BrowserFrame
      label={image.label}
      compact={compact}
      className={cn("shadow-soft-sm", className)}
    >
      <div className="p-1.5">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className="block h-auto w-full rounded-md"
        />
      </div>
    </BrowserFrame>
  );
}
