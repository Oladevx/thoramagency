"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ShowcaseItem } from "@/data/showcase";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";
import { ProductGallery } from "./ui/ProductGallery";
import { Badge } from "./ui/Badge";
import { SolutionIllustration } from "./illustrations/SolutionIllustration";
import {
  BenefitList,
  ShowcaseActions,
  ShowcaseMetrics,
  tabBaseClasses,
  tabIdleClasses,
  tabSelectedClasses,
} from "./ShowcaseParts";
import { cn } from "@/lib/utils";

interface ProductShowcaseProps {
  items: ShowcaseItem[];
}

/**
 * "Explore our products" — manual, accessible product tabs. Each panel shows
 * the problem, the outcome, benefits, verified metrics, screenshots (with an
 * expandable gallery) and links to demo, product detail and case study.
 */
export function ProductShowcase({ items }: ProductShowcaseProps) {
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
    <Section id="products" tone="secondary" aria-labelledby="showcase-heading">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="showcase-heading"
          eyebrow="Explore our products"
          title="See what we have built, and how it works."
          description="Switch between live products and client platforms to see the problem each one solves, the workflows behind it and the results reported so far."
          className="max-w-2xl"
        />
        <Link
          href="/products"
          className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          <span>View all products</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Tab list */}
      <div
        role="tablist"
        aria-label="Thoram Group products and platforms"
        className="no-scrollbar -mx-1 mt-8 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible"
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
              className={cn(tabBaseClasses, selected ? tabSelectedClasses : tabIdleClasses)}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${current.id}`}
        tabIndex={0}
        className="mt-5 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-10">
            {/* Text column */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="brand">{current.kindLabel}</Badge>
                <span className="text-sm font-medium text-content-muted">
                  {current.category}
                </span>
              </div>
              <h3 className="type-h3 mt-3 text-content">{current.name}</h3>
              <p className="mt-2 text-[1.0625rem] font-medium leading-relaxed text-content">
                {current.positioning}
              </p>

              <dl className="mt-6 space-y-4">
                <div className="border-l-2 border-line-strong pl-4">
                  <dt className="text-xs font-semibold text-content-muted">The problem</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-relaxed text-content-secondary">
                    {current.problem}
                  </dd>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <dt className="text-xs font-semibold text-brand-dark">What changed</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-relaxed text-content-secondary">
                    {current.outcome}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-content">Key benefits</h4>
                <div className="mt-3">
                  <BenefitList benefits={current.benefits} />
                </div>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <ShowcaseMetrics item={current} />
              </div>

              <div className="mt-7">
                <ShowcaseActions item={current} />
              </div>
            </div>

            {/* Visual column */}
            <div className="min-w-0">
              {current.images.length > 0 ? (
                <ProductGallery
                  key={current.id}
                  images={current.images}
                  name={current.name}
                  chromeLabel={`${current.name} · product screenshots`}
                />
              ) : (
                <figure className="m-0">
                  <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft-md">
                    <SolutionIllustration type="lead-routing" />
                  </div>
                  <figcaption className="mt-2.5 text-xs leading-relaxed text-content-muted">
                    Workflow illustration of automated inquiry routing. No public
                    screenshot is available for this client platform.
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
