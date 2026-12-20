import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { caseStudiesData } from "@/data/caseStudies";

/** Homepage featured work: three case studies with real screenshots. */
export function FeaturedCaseStudies() {
  const featured = caseStudiesData
    .filter((study) => study.featured || ["eduthoram-portal", "scalewealth-crm", "manna-bible"].includes(study.slug))
    .slice(0, 3);

  return (
    <Section id="case-studies" tone="brand" aria-labelledby="work-heading">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="work-heading"
          eyebrow="Selected work"
          title="Real products. Measurable outcomes."
          description="Every project below is software people use in their day-to-day work. Open a case study to see the challenge, the build and the results reported."
          className="max-w-2xl"
        />
        <Link
          href="/case-studies"
          className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          <span>View all case studies</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>
    </Section>
  );
}
