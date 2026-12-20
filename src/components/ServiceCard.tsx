import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { ServiceVisual } from "./ui/ServiceVisual";
import { cn } from "@/lib/utils";

export const serviceCtaLabels: Record<string, string> = {
  "business-systems": "Explore business systems",
  "customer-platforms": "Explore customer platforms",
  "mobile-products": "Explore mobile apps",
  "automation-ai": "Explore AI & automation",
  "strategy-architecture": "Explore strategy & architecture",
};

interface ServiceCardProps {
  service: Service;
  /** Include the custom illustration (used in the homepage bento). */
  showIllustration?: boolean;
  className?: string;
  headingLevel?: "h2" | "h3";
}

export function ServiceCard({
  service,
  showIllustration = false,
  className,
  headingLevel: Heading = "h3",
}: ServiceCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[border-color,box-shadow,transform] duration-300 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-soft-md",
        className
      )}
    >
      {showIllustration && (
        <div className="flex bg-brand-soft p-3 sm:p-4 md:min-h-[340px] md:items-center">
          <ServiceVisual service={service} compact className="w-full" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <Heading className="type-card text-content">{service.cardTitle}</Heading>
        <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-content-secondary">
          {service.cardBenefit}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {service.deliverables.slice(0, 3).map((deliverable) => (
            <span
              key={deliverable.name}
              className="rounded-full border border-line bg-surface-secondary px-2.5 py-1 text-xs font-medium text-content-secondary"
            >
              {deliverable.name}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-6">
          <Link
            href={`/services/${service.id}`}
            className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            <span>{serviceCtaLabels[service.id] || `Explore ${service.navLabel.toLowerCase()}`}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
