import { ArrowRight, ExternalLink, Check } from "lucide-react";
import type { ShowcaseItem } from "@/data/showcase";

/** Shared tab styling for product switchers. */
export const tabBaseClasses =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[0.8125rem] font-semibold transition-[background-color,border-color,color] duration-200 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export const tabSelectedClasses = "border-content bg-content text-white";
export const tabIdleClasses =
  "border-line bg-white text-content-secondary hover:border-line-strong hover:text-content";

/** Convert ShowcaseItem metrics into a compact inline list. */
export function ShowcaseMetrics({ item }: { item: ShowcaseItem }) {
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {item.metrics.map((metric) => (
        <div key={metric.label}>
          <dt className="sr-only">{metric.label}</dt>
          <dd className="m-0">
            <span className="block tabular-nums text-2xl font-[680] leading-none tracking-[-0.03em] text-content">
              {metric.value}
            </span>
            <span className="mt-1.5 block text-sm text-content-secondary">
              {metric.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Shared action row linking to demo, product detail and case study. */
export function ShowcaseActions({
  item,
  tone = "light",
}: {
  item: ShowcaseItem;
  tone?: "light" | "dark";
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {item.demoUrl && (
        <a
          href={item.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-dark"
        >
          <span>Try the live demo</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
      {item.productUrl && (
        <a
          href={item.productUrl}
          className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand transition-colors duration-200 hover:text-brand-dark"
        >
          <span>View product details</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        </a>
      )}
      {item.caseStudyUrl && (
        <a
          href={item.caseStudyUrl}
          className={
            tone === "dark"
              ? "group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              : "group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-content-secondary underline decoration-line-strong underline-offset-4 transition-colors hover:text-content"
          }
        >
          <span>Read the case study</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}

/** Bulleted benefit list used inside product showcase panels. */
export function BenefitList({
  benefits,
  tone = "light",
}: {
  benefits: string[];
  tone?: "light" | "dark";
}) {
  return (
    <ul className="space-y-2.5">
      {benefits.map((benefit) => (
        <li key={benefit} className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className={
              tone === "dark"
                ? "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#B9A3FF]"
                : "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success"
            }
          >
            <Check className="h-3 w-3" strokeWidth={2.6} />
          </span>
          <span
            className={
              tone === "dark"
                ? "text-[0.9375rem] leading-relaxed text-white/[0.85]"
                : "text-[0.9375rem] leading-relaxed text-content-secondary"
            }
          >
            {benefit}
          </span>
        </li>
      ))}
    </ul>
  );
}
