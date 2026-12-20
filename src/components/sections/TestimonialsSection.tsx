import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Testimonial } from "@/components/Testimonial";
import { caseStudiesData } from "@/data/caseStudies";

/**
 * Client perspectives drawn only from quotes already published in Thoram
 * Group case studies (attributed by role, no invented names or star ratings).
 */
const testimonialSlugs = ["eduthoram-portal", "manna-bible", "nissie-shelters"];

export function TestimonialsSection() {
  const testimonials = testimonialSlugs
    .map((slug) => caseStudiesData.find((study) => study.slug === slug))
    .filter((study): study is (typeof caseStudiesData)[number] => Boolean(study));

  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials" tone="white" aria-labelledby="testimonials-heading">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Client perspectives"
          title="What clients say about working with us."
          description="Quotes shared in our published case studies. Each one is attributed by role and organisation."
          className="max-w-2xl"
        />
        <Link
          href="/case-studies"
          className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          <span>Read the case studies</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {testimonials.map((study) =>
          study.testimonial ? (
            <div key={study.slug} className="flex h-full flex-col">
              <Testimonial
                quote={study.testimonial.quote}
                author={study.testimonial.author}
                role={study.testimonial.role}
                className="flex-1"
              />
              <Link
                href={`/case-studies/${study.slug}`}
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-semibold text-brand hover:text-brand-dark"
              >
                Read the {study.shortTitle} case study
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ) : null
        )}
      </div>
    </Section>
  );
}
