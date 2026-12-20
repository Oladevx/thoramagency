import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageCard } from "@/components/PackageCard";
import { packages, packageTermsNote } from "@/data/site";

/** Three engagement packages — existing names, timelines and deliverables preserved. */
export function PackagesSection() {
  return (
    <Section id="packages" tone="white" aria-labelledby="packages-heading">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="packages-heading"
          eyebrow="Engagement options"
          title="A clear starting point, scoped to your business."
          description="Choose the route that best matches your goal. We will confirm the right fit and a fixed, itemised scope in your written proposal."
          className="max-w-2xl"
        />
        <Link
          href="/contact"
          className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          <span>Discuss your project</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {packages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 text-sm text-content-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl">{packageTermsNote}</p>
        <p className="shrink-0">
          Prices are quoted per project —{" "}
          <Link href="/contact" className="font-semibold text-brand underline-offset-4 hover:underline">
            request a proposal
          </Link>
          .
        </p>
      </div>
    </Section>
  );
}
