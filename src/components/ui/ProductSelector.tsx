"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import type { ShowcaseItem } from "@/data/showcase";
import { ProductPreview } from "./ProductPreview";
import { cn } from "@/lib/utils";

interface ProductSelectorProps {
  items: ShowcaseItem[];
  className?: string;
}

/**
 * Manual product switcher for the hero. Buttons are a proper ARIA tablist
 * with arrow-key, Home and End navigation. Nothing rotates automatically, and
 * the first product is rendered on the server so it works without JavaScript.
 */
export function ProductSelector({ items, className }: ProductSelectorProps) {
  const [active, setActive] = useState(0);
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const current = items[active] ?? items[0];
  if (!current) return null;

  const focusTab = (index: number) => {
    const next = (index + items.length) % items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(items.length - 1);
        break;
    }
  };

  return (
    <div className={cn("min-w-0", className)}>
      {/* Product tabs */}
      <div
        role="tablist"
        aria-label="Preview Thoram Group products"
        className="no-scrollbar -mx-1 mb-3 flex gap-2 overflow-x-auto px-1 pb-1"
      >
        {items.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[0.8125rem] font-semibold transition-[background-color,border-color,color] duration-200 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                selected
                  ? "border-content bg-content text-white"
                  : "border-line bg-white text-content-secondary hover:border-line-strong hover:text-content"
              )}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Active panel */}
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${current.id}`}
        tabIndex={0}
        className="rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <ProductPreview item={current} priority={active === 0} />

        <div className="mt-4 rounded-2xl border border-line bg-white p-4 shadow-soft-sm sm:p-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-content">
              {current.name}
            </h2>
            <span className="text-[0.8125rem] font-medium text-content-muted">
              {current.category}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-content-secondary">
            {current.outcome}
          </p>

          <div className="mt-3.5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-3.5">
            {current.metrics.map((metric) => (
              <div key={metric.label} className="flex items-baseline gap-2">
                <span className="tabular-nums text-[0.9375rem] font-bold text-content">
                  {metric.value}
                </span>
                <span className="text-xs text-content-muted">{metric.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            {current.demoUrl && (
              <a
                href={current.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Try the live demo</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-smooth group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  aria-hidden="true"
                />
              </a>
            )}
            {current.productUrl && (
              <a
                href={current.productUrl}
                className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-content transition-colors hover:text-brand"
              >
                <span>View product details</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </a>
            )}
            {current.caseStudyUrl && (
              <a
                href={current.caseStudyUrl}
                className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-content-secondary transition-colors hover:text-brand"
              >
                <span>{current.caseStudyLabel ?? "Read the case study"}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-content-muted">
          {current.visual === "lead-routing"
            ? "Workflow illustration — no public screenshot is available for this client platform."
            : "Screenshots from live Thoram Group products and delivered client work."}
        </p>
      </div>
    </div>
  );
}
