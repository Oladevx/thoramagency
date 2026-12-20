import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";
import { BrowserFrame } from "./ui/BrowserFrame";
import { Badge } from "./ui/Badge";
import { SolutionIllustration } from "./illustrations/SolutionIllustration";
import { cn } from "@/lib/utils";

interface CaseStudyCardProps {
  study: CaseStudy;
  className?: string;
  /** Larger imagery for the featured card in the listing. */
  featured?: boolean;
  headingLevel?: "h2" | "h3";
}

export function CaseStudyCard({
  study,
  className,
  featured = false,
  headingLevel: Heading = "h3",
}: CaseStudyCardProps) {
  const image = study.image;
  const tags = [study.primaryCategory === "education" ? "Education" : study.primaryCategory === "real-estate" ? "Real estate" : study.primaryCategory === "mobile" ? "Mobile app" : "Web platform"];

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[border-color,box-shadow,transform] duration-300 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-soft-md",
        className
      )}
    >
      <div className="bg-surface-secondary p-4 sm:p-5">
        {image ? (
          <BrowserFrame label={`${study.shortTitle} preview`} compact className="shadow-soft-sm transition-shadow duration-300 group-hover:shadow-soft-md">
            <div className="p-1.5">
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full rounded-md"
              />
            </div>
          </BrowserFrame>
        ) : (
          <div className="overflow-hidden rounded-xl border border-line bg-white shadow-soft-sm">
            <SolutionIllustration type="lead-routing" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          {tags.map((tag) => (
            <Badge key={tag} tone="brand">
              {tag}
            </Badge>
          ))}
          <span className="text-xs font-medium text-content-muted">{study.client}</span>
        </div>

        <Heading
          className={cn(
            "mt-3 text-content",
            featured ? "type-h3" : "type-card"
          )}
        >
          <Link
            href={`/case-studies/${study.slug}`}
            className="rounded-sm transition-colors duration-200 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {/* Stretch the heading link across the card for a large click target */}
            <span className="after:absolute after:inset-0 after:content-['']">{study.shortTitle}</span>
          </Link>
        </Heading>
        <p className="mt-1 text-sm font-medium text-content-muted">{study.industry}</p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
          {study.summary}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <span className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand">
            Read case study
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </span>
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-content-secondary transition-colors hover:text-content"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              {study.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
