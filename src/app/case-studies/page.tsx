import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { CaseStudiesExplorer } from "@/components/CaseStudiesExplorer";
import { FinalCTA } from "@/components/FinalCTA";
import { caseStudiesData } from "@/data/caseStudies";
import { defaultOgImage } from "@/data/site";

export const metadata: Metadata = {
  title: "Case Studies — Real Products, Measurable Outcomes",
  description:
    "Explore Thoram Group case studies: EduThoramOS school management, Scale Wealth brokerage CRM, D-Wealth admissions CRM, Manna Bible and Nissie Shelters — with real screenshots, capabilities and reported results.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies — Thoram Group",
    description:
      "Real products. Measurable outcomes. See the challenge, solution and results behind platforms built by Thoram Group.",
    url: "/case-studies",
    images: [defaultOgImage],
  },
};

export default function CaseStudiesPage() {
  const clients = Array.from(new Set(caseStudiesData.map((study) => study.client)));

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-brand-soft">
        <Container className="hero-pad">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
            <div className="max-w-3xl">
              <Eyebrow>Case studies</Eyebrow>
              <h1 className="type-h1 mt-4 text-content">
                Real products. Measurable outcomes.
              </h1>
              <p className="type-lead mt-5">
                Every project below is software people use in their day-to-day
                work. Open a case study to see the challenge, what we built, the
                decisions behind it and the results reported.
              </p>
            </div>
            <div className="space-y-5">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-content-secondary">
                {["Real screenshots", "Published results", "Client quotes"].map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button href="/contact" size="lg" className="w-full sm:w-auto">
                <span>Build a similar system</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
          <p className="mt-8 border-t border-brand/15 pt-4 text-sm text-content-muted">
            Published work for {clients.length} client platforms across education,
            real estate, mobile and web.
          </p>
        </Container>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-[1240px] px-5 py-16 text-sm text-content-muted sm:px-8">
            Loading case studies…
          </div>
        }
      >
        <CaseStudiesExplorer />
      </Suspense>

      <FinalCTA
        eyebrow="Have a similar problem?"
        title="Build a system your team actually relies on."
        description="Tell us about the workflow, customer journey or bottleneck you want to improve. We will share an honest view of what it takes and a scoped written proposal."
        primaryHref="/contact"
        primaryLabel="Start a Project"
        note="No obligation. Scope, milestones, timeline and fees are agreed in writing before any work begins."
      />
    </>
  );
}
