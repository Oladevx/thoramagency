import { Check, ChevronDown } from "lucide-react";
import type { EngagementPackage } from "@/data/site";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { cn } from "@/lib/utils";

interface PackageCardProps {
  pkg: EngagementPackage;
  className?: string;
}

export function PackageCard({ pkg, className }: PackageCardProps) {
  const visible = pkg.deliverables.slice(0, 2);
  const rest = pkg.deliverables.slice(2);

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border border-line bg-white p-6 sm:p-7",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <Badge tone="brand">{pkg.label}</Badge>
        <span className="text-sm font-semibold text-content">{pkg.timeline}</span>
      </div>

      <h3 className="type-card mt-4 text-content">{pkg.name}</h3>
      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-content-secondary">
        {pkg.positioning}
      </p>

      <dl className="mt-5 space-y-2 border-y border-line py-4 text-sm">
        <div className="flex gap-2">
          <dt className="shrink-0 font-semibold text-content">Best for</dt>
          <dd className="text-content-secondary">{pkg.idealFor}</dd>
        </div>
      </dl>

      <ul className="mt-5 space-y-2.5 text-sm text-content-secondary">
        {visible.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {rest.length > 0 && (
        <details className="group mt-4 rounded-xl border border-line bg-surface-secondary">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-content transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
            <span>Show all deliverables ({rest.length} more)</span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-content-muted transition-transform duration-200 ease-smooth group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <ul className="space-y-2.5 border-t border-line px-4 py-4 text-sm text-content-secondary">
            {rest.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="mt-auto pt-7">
        <Button href={pkg.ctaHref} variant="dark" className="w-full">
          {pkg.ctaLabel}
        </Button>
        <p className="mt-3 text-center text-xs text-content-muted">
          Timeline confirmed in your written proposal.
        </p>
      </div>
    </article>
  );
}
