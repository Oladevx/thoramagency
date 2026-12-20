import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  /** Short attribution context, e.g. the client and project name. */
  context?: string;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Attributed quote from an existing case study. Only approved, already
 * published quotes should be passed here — no star ratings or invented names.
 */
export function Testimonial({
  quote,
  author,
  role,
  context,
  tone = "light",
  className,
}: TestimonialProps) {
  return (
    <figure
      className={cn(
        "rounded-2xl border p-6 sm:p-8",
        tone === "dark"
          ? "border-white/[0.12] bg-white/[0.04] text-white"
          : "border-line bg-surface-secondary text-content",
        className
      )}
    >
      <Quote
        className={cn("h-6 w-6", tone === "dark" ? "text-[#B9A3FF]" : "text-brand")}
        aria-hidden="true"
      />
      <blockquote className="mt-4">
        <p
          className={cn(
            "text-[1.0625rem] leading-relaxed sm:text-lg",
            tone === "dark" ? "text-white/90" : "text-content"
          )}
        >
          &ldquo;{quote}&rdquo;
        </p>
      </blockquote>
      <figcaption
        className={cn(
          "mt-5 text-sm",
          tone === "dark" ? "text-content-inverse-muted" : "text-content-secondary"
        )}
      >
        <span
          className={cn(
            "block font-semibold",
            tone === "dark" ? "text-white" : "text-content"
          )}
        >
          {author}
        </span>
        <span>
          {role}
          {context ? ` · ${context}` : ""}
        </span>
      </figcaption>
    </figure>
  );
}
