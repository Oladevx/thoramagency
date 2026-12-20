import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { ServiceVisual } from "@/components/ui/ServiceVisual";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { FinalCTA } from "@/components/FinalCTA";
import { FAQSection } from "@/components/sections/FAQSection";
import { servicesData, getServiceFaqs } from "@/data/services";
import { getCaseStudiesForServiceSlugs } from "@/data/caseStudies";
import { generalFaqs, defaultOgImage } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services — Business Systems, Customer Platforms, Mobile & AI Automation",
  description:
    "Explore what Thoram Group builds: business systems, customer platforms and SaaS, mobile apps, AI and automation, and technical strategy. See how each engagement works, what you receive and related case studies.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — Thoram Group",
    description:
      "Business systems, customer platforms, mobile apps, AI and automation, and technical strategy — scoped in writing and built around how your organisation works.",
    url: "/services",
    images: [defaultOgImage],
  },
};

const capabilityCta: Record<string, string> = {
  "business-systems": "Explore business systems",
  "customer-platforms": "Explore customer platforms",
  "mobile-products": "Explore mobile apps",
  "automation-ai": "Explore AI & automation",
  "strategy-architecture": "Explore strategy & architecture",
};

const navItems = servicesData.map((service) => ({
  id: service.id,
  label: service.navLabel,
}));

export default function ServicesPage() {
  const business = servicesData[0];

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-brand-soft">
        <Container className="hero-pad">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div className="max-w-2xl">
              <Eyebrow>Services</Eyebrow>
              <h1 className="type-h1 mt-4 text-content">
                Software that solves the business problem, not just the brief.
              </h1>
              <p className="type-lead mt-5">
                From one operational bottleneck to a complete customer
                platform, we scope the work in plain business terms, build it
                in visible milestones and hand over what you paid for.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg" className="w-full sm:w-auto">
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href="#business-systems"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Explore services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="min-w-0">
              <figure className="m-0 overflow-hidden rounded-2xl border border-line bg-brand-soft p-3 shadow-soft-md sm:p-4">
                <ServiceVisual service={business} priority />
                <figcaption className="mt-3 px-1 text-xs leading-relaxed text-content-secondary">
                  {business.image?.caption ??
                    "Illustrative workflow: one operational system connecting enquiries, scheduling, billing and reporting."}
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* Capability anchor navigation */}
      <nav
        aria-label="Services on this page"
        className="sticky top-16 z-30 border-b border-line bg-white/[0.94] backdrop-blur-md lg:top-[68px]"
      >
        <Container className="no-scrollbar flex gap-1 overflow-x-auto py-2 sm:py-2.5">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex min-h-11 shrink-0 items-center rounded-full px-3.5 text-sm font-medium text-content-secondary transition-colors duration-200 hover:bg-surface-secondary hover:text-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#faq"
            className="inline-flex min-h-11 shrink-0 items-center rounded-full px-3.5 text-sm font-medium text-content-secondary transition-colors duration-200 hover:bg-surface-secondary hover:text-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            FAQ
          </a>
        </Container>
      </nav>

      {/* Alternating service sections */}
      {servicesData.map((service, index) => {
        const flipped = index % 2 === 1;
        const studies = getCaseStudiesForServiceSlugs(service.caseStudySlugs);
        const faqs = getServiceFaqs(service);
        const isSecondary = index % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-heading`}
            className={cn(
              "scroll-mt-32 border-b border-line lg:scroll-mt-36",
              isSecondary ? "bg-surface-secondary" : "bg-white"
            )}
          >
            <Container className="section-y">
              <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
                {/* Copy — first in the DOM so the h2 precedes every h3; positioned visually below the illustration on mobile */}
                <div
                  className={cn(
                    "order-2 min-w-0",
                    flipped ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <Eyebrow>{service.eyebrow}</Eyebrow>
                  <h2
                    id={`${service.id}-heading`}
                    className="type-h2 mt-4 text-content"
                  >
                    {service.title}
                  </h2>
                  <p className="type-lead mt-5">{service.tagline}</p>

                  <div className="mt-7 space-y-5">
                    <div className="border-l-2 border-line-strong pl-4">
                      <h3 className="text-sm font-semibold text-content">
                        The problem
                      </h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-content-secondary">
                        {service.problem}
                      </p>
                    </div>
                    <div className="border-l-2 border-brand pl-4">
                      <h3 className="text-sm font-semibold text-brand-dark">
                        How we approach it
                      </h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-content-secondary">
                        {service.approach}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7">
                    <h3 className="text-sm font-semibold text-content">
                      What improves
                    </h3>
                    <ul className="mt-3 grid gap-2.5">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success"
                          >
                            <Check
                              className="h-3 w-3"
                              strokeWidth={2.6}
                              aria-hidden="true"
                            />
                          </span>
                          <span className="text-[0.9375rem] leading-relaxed text-content-secondary">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Button
                      href={`/contact?service=${service.id}`}
                      variant="dark"
                    >
                      <span>Discuss your project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Link
                      href={`/services/${service.id}`}
                      className="group inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
                    >
                      <span>{capabilityCta[service.id]}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  {/* Service-specific FAQs */}
                  {faqs.length > 0 && (
                    <div className="mt-9 border-t border-line pt-6">
                      <h3 className="text-base font-semibold text-content">
                        Common questions about {service.navLabel.toLowerCase()}
                      </h3>
                      <Accordion
                        items={faqs.map((faq) => ({
                          question: faq.question,
                          answer: faq.answer,
                        }))}
                        className="mt-3"
                      />
                    </div>
                  )}
                </div>

                {/* Visual — first on mobile, alternating side on desktop */}
                <div
                  className={cn(
                    "order-1 min-w-0",
                    flipped ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <div className="lg:sticky lg:top-40">
                    <figure className="m-0 overflow-hidden rounded-2xl border border-line bg-brand-soft p-3 shadow-soft-sm sm:p-4">
                      <ServiceVisual service={service} />
                      <figcaption className="mt-3 px-1 text-xs leading-relaxed text-content-secondary">
                        {service.image?.caption ??
                          "Illustrative workflow showing how this service connects people, data and day-to-day operations."}
                      </figcaption>
                    </figure>

                    {/* Deliverables & technical detail */}
                    <details className="group mt-4 rounded-2xl border border-line bg-white">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-[0.9375rem] font-semibold text-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                        <span>What you receive &amp; how it is built</span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-content-muted transition-transform duration-200 ease-smooth group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-line px-5 pb-6 pt-5">
                        <h3 className="text-sm font-semibold text-content">
                          Typical deliverables
                        </h3>
                        <ul className="mt-3 space-y-3">
                          {service.deliverables.map((deliverable) => (
                            <li
                              key={deliverable.name}
                              className="flex items-start gap-2.5"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-success"
                                aria-hidden="true"
                              />
                              <div>
                                <p className="text-sm font-medium text-content">
                                  {deliverable.name}
                                </p>
                                <p className="mt-0.5 text-sm leading-relaxed text-content-secondary">
                                  {deliverable.description}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>

                        <h3 className="mt-6 text-sm font-semibold text-content">
                          Technology
                        </h3>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {service.tech.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-line bg-surface-secondary px-3 py-1.5 font-mono text-xs font-medium text-content-secondary"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>

                        {service.technicalNotes.length > 0 && (
                          <>
                            <h3 className="mt-6 text-sm font-semibold text-content">
                              Engineering notes
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-content-secondary">
                              {service.technicalNotes.map((note) => (
                                <li key={note} className="flex items-start gap-2">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60"
                                  />
                                  <span>{note}</span>
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                    </details>
                  </div>
                </div>
              </div>

              {/* Related case studies */}
              {studies.length > 0 && (
                <div className="mt-14 border-t border-line pt-10">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <Eyebrow>Related work</Eyebrow>
                      <h3 className="type-h3 mt-3 text-content">
                        See this capability in practice.
                      </h3>
                    </div>
                    <Link
                      href="/case-studies"
                      className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
                    >
                      <span>All case studies</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                  <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {studies.slice(0, 3).map((study) => (
                      <CaseStudyCard key={study.slug} study={study} />
                    ))}
                  </div>
                </div>
              )}
            </Container>
          </section>
        );
      })}

      {/* Shared FAQ */}
      <FAQSection
        tone="secondary"
        items={generalFaqs}
        eyebrow="Services FAQ"
        title="Questions before you brief us."
        description="How engagements are scoped, priced, owned and supported. If your question is not covered, ask us directly."
      />

      <FinalCTA
        eyebrow="Start a project"
        title="Tell us where the business is stuck."
        description="Share the workflow, system or customer journey that needs to change. We will tell you which service fits, what it involves and what it should cost — in writing."
        primaryHref="/contact"
      />
    </>
  );
}
