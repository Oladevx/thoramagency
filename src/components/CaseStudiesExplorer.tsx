"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import {
  caseStudiesData,
  caseStudyCategories,
  type CaseStudyCategory,
} from "@/data/caseStudies";
import { CaseStudyCard } from "./CaseStudyCard";
import { BrowserFrame } from "./ui/BrowserFrame";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

type FilterId = "all" | CaseStudyCategory;

const validIds = new Set(caseStudyCategories.map((category) => category.id));

function isFilterId(value: string | null): value is FilterId {
  return value !== null && validIds.has(value as FilterId);
}

/**
 * Client-side case-study explorer. Filters live in the URL (`?category=`),
 * so links are shareable and browser back/forward restores the filter. Each
 * case study also keeps its slug as an anchor id for legacy hash links.
 */
export function CaseStudiesExplorer() {
  const router = useRouter();
  const pathname = usePathname() || "/case-studies";
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const active: FilterId = isFilterId(categoryParam) ? categoryParam : "all";

  const filtered =
    active === "all"
      ? caseStudiesData
      : caseStudiesData.filter((study) => study.categories.includes(active));

  const countFor = (id: FilterId) =>
    id === "all"
      ? caseStudiesData.length
      : caseStudiesData.filter((study) => study.categories.includes(id)).length;

  const selectCategory = (id: FilterId) => {
    const params = new URLSearchParams(searchParams.toString());
    if (id === "all") {
      params.delete("category");
    } else {
      params.set("category", id);
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const resetFilters = () => {
    router.push(pathname, { scroll: false });
  };

  const featured = active === "all" ? filtered[0] : undefined;
  const rest = featured ? filtered.slice(1) : filtered;

  return (
    <div>
      {/* Filters */}
      <div className="border-y border-line bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-5 py-4 sm:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter case studies by category"
              className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1"
            >
              {caseStudyCategories.map((category) => {
                const selected = active === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => selectCategory(category.id)}
                    className={[
                      "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-[background-color,border-color,color] duration-200 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                      selected
                        ? "border-content bg-content text-white"
                        : "border-line bg-white text-content-secondary hover:border-line-strong hover:text-content",
                    ].join(" ")}
                  >
                    <span>{category.label}</span>
                    <span
                      className={[
                        "tabular-nums text-xs font-medium",
                        selected ? "text-white/70" : "text-content-muted",
                      ].join(" ")}
                    >
                      {countFor(category.id)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-content-muted" role="status" aria-live="polite">
              Showing {filtered.length}{" "}
              {filtered.length === 1 ? "case study" : "case studies"}
              {active !== "all" ? ` in ${caseStudyCategories.find((c) => c.id === active)?.label}` : ""}
            </p>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        {filtered.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-line bg-white p-8 text-center">
            <h2 className="type-h3 text-content">No case studies in this category yet.</h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
              We only publish case studies once the work is live and the client
              is happy for us to share it. Show all work, or tell us what you
              are building and we will point you to the closest example.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button onClick={resetFilters} variant="dark">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Show all work</span>
              </Button>
              <Button href="/contact" variant="outline">
                Start a project
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 sm:space-y-10">
            {/* Featured case study */}
            {featured && (
              <article
                id={featured.slug}
                className="group relative scroll-mt-28 overflow-hidden rounded-2xl border border-line bg-white transition-[border-color,box-shadow] duration-300 ease-smooth hover:border-line-strong hover:shadow-soft-md"
              >
                <div className="grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
                  <div className="bg-surface-secondary p-4 sm:p-6 lg:p-8">
                    {featured.image ? (
                      <BrowserFrame
                        label={`${featured.shortTitle} — product preview`}
                        className="shadow-soft-md"
                      >
                        <div className="p-1.5 sm:p-2">
                          <img
                            src={featured.image.src}
                            alt={featured.image.alt}
                            width={featured.image.width}
                            height={featured.image.height}
                            loading="eager"
                            decoding="async"
                            fetchPriority="high"
                            className="block h-auto w-full rounded-md"
                          />
                        </div>
                      </BrowserFrame>
                    ) : null}
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="brand">Featured case study</Badge>
                      <span className="text-sm font-medium text-content-muted">
                        {featured.client}
                      </span>
                    </div>
                    <h2 className="type-h2 mt-4 text-content">
                      <Link
                        href={`/case-studies/${featured.slug}`}
                        className="rounded-sm transition-colors duration-200 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                      >
                        <span className="after:absolute after:inset-0 after:content-['']">
                          {featured.title}
                        </span>
                      </Link>
                    </h2>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-content-secondary">
                      {featured.summary}
                    </p>
                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
                      <div>
                        <dt className="text-xs font-medium text-content-muted">Industry</dt>
                        <dd className="mt-1 text-sm font-medium leading-snug text-content">
                          {featured.industry}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-content-muted">Highlights</dt>
                        <dd className="mt-1 text-sm font-medium leading-snug text-content">
                          {featured.impact[0]}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <span className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand">
                        Read case study
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                          aria-hidden="true"
                        />
                      </span>
                      {featured.liveUrl && (
                        <a
                          href={featured.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative z-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-content-secondary transition-colors hover:text-content"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Try the live demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* Remaining studies */}
            {rest.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((study) => (
                  <div key={study.slug} id={study.slug} className="scroll-mt-28">
                    <CaseStudyCard
                      study={study}
                      headingLevel={featured ? "h3" : "h2"}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
