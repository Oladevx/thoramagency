import { cn } from "@/lib/utils";

interface MetricProps {
  value: string;
  label: string;
  description?: string;
  tone?: "light" | "dark";
  className?: string;
  valueClassName?: string;
}

/**
 * One statistic in an open layout — no decorative card or gradient.
 * `value` stays in Geist Sans for legibility; figures use tabular numerals.
 */
export function Metric({
  value,
  label,
  description,
  tone = "light",
  className,
  valueClassName,
}: MetricProps) {
  // Deliberately stateless: value, label and an optional description only.
  return (
    <div className={cn("min-w-0", className)}>
      <div
        className={cn(
          "tabular-nums text-[clamp(2.25rem,1.7rem+2.2vw,3.5rem)] font-[680] leading-[1.05] tracking-[-0.035em]",
          tone === "dark" ? "text-white" : "text-content",
          valueClassName
        )}
      >
        {value}
      </div>
      <div
        className={cn(
          "mt-2 text-[0.9375rem] font-semibold",
          tone === "dark" ? "text-white" : "text-content"
        )}
      >
        {label}
      </div>
      {description && (
        <p
          className={cn(
            "mt-1.5 max-w-[34ch] text-sm leading-relaxed",
            tone === "dark" ? "text-content-inverse-muted" : "text-content-secondary"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
