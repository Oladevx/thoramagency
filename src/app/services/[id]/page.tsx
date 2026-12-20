import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { ServiceVisual } from "@/components/ui/ServiceVisual";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { FinalCTA } from "@/components/FinalCTA";
import {
  servicesData,
  resolveService,
  getAllServiceRouteIds,
  getServiceFaqs,
} from "@/data/services";
import { getCaseStudiesForServiceSlugs } from "@/data/caseStudies";
import { siteConfig, defaultOgImage, defaultOgImagePath } from "@/data/site";

interface ServicePageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return getAllServiceRouteIds().map((id) => ({ id }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = resolveService(params.id);
  if (!service) return { title: "Service not found" };

  const description =
    service.summary.length > 158
      ? `${service.summary.slice(0, 157).trimEnd()}…`
      : service.summary;

  return {
    title: `${service.navLabel} — ${service.pageTitle}`,
    description,
    alternates: { canonical: `/services/${service.id}` },
    openGraph: {
      type: "website",
      title: `${service.navLabel} — Thoram Group`,
      description,
      url: `/services/${service.id}`,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.navLabel} — Thoram Group`,
      description,
      images: [defaultOgImagePath],
    },
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = resolveService(params.id);
  if (!service) notFound();

  const studies = getCaseStudiesForServiceSlugs(service.caseStudySlugs);
  const faqs = getServiceFaqs(service);
  const otherServices = servicesData.filter((item) => item.id !== service.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteConfig.url}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.navLabel,
        item: `${siteConfig.url}/services/${service.id}`,
      },
    ],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-line bg-brand-soft">
        <Container className="pb-12 pt-6 sm:pb-16 lg:pb-20 lg:pt-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-content-secondary">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center rounded px-1 hover:text-content"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-content-muted" />
              </li>
              <li>
                <Link
                  href="/services"
                  className="inline-flex min-h-11 items-center rounded px-1 hover:text-content"
                >
                  Services
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-content-muted" />
              </li>
              <li
                aria-current="page"
                className="inline-flex min-h-11 items-center px-1 font-medium text-content"
              >
                {service.navLabel}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-14">
            <div className="min-w-0">
              <Eyebrow>{service.eyebrow}</Eyebrow>
              <h1 className="type-h1 mt-4 text-content">{service.pageTitle}</h1>
              <p className="type-lead mt-5">{service.tagline}</p>
              <p className="mt-4 text-base leading-relaxed text-content-secondary">
                {service.summary}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  href={`/contact?service=${service.id}`}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Discuss your project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Link
                  href="#related-work"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 px-2 text-[0.9375rem] font-semibold text-content transition-colors hover:text-brand"
                >
                  <span>See related work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="min-w-0">
              <figure className="m-0 overflow-hidden rounded-2xl border border-line bg-brand-soft p-3 shadow-soft-md sm:p-4">
                <ServiceVisual service={service} priority />
                <figcaption className="mt-3 px-1 text-xs leading-relaxed text-content-secondary">
                  {service.image?.caption ??
                    `Illustrative workflow showing how ${service.navLabel.toLowerCase()} connect people, data and day-to-day operations.`}
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* Problem and approach */}
      <Section tone="white" aria-labelledby="service-problem-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Eyebrow>The problem we solve</Eyebrow>
            <h2 id="service-problem-heading" className="type-h2 mt-4 text-content">
              What is getting in the way.
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-content-secondary">
              {service.problem}
            </p>
          </div>
          <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="type-h2 mt-4 text-content">
              A practical route to the outcome.
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-content-secondary">
              {service.approach}
            </p>
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section tone="secondary" aria-labelledby="service-benefits-heading">
        <SectionHeading
          id="service-benefits-heading"
          eyebrow="What improves"
          title="The outcome your team should expect."
          description="Every engagement is scoped against concrete operational improvements, agreed in writing before work begins."
          className="max-w-2xl"
        />
        <ul className="mt-9 grid gap-4 sm:grid-cols-2">
          {service.benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-soft text-success"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
              </span>
              <span className="text-[0.9375rem] leading-relaxed text-content">
                {benefit}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Deliverables and tech */}
      <Section tone="white" aria-labelledby="service-deliverables-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <Eyebrow>What you receive</Eyebrow>
            <h2
              id="service-deliverables-heading"
              className="type-h2 mt-4 text-content"
            >
              Typical deliverables.
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-content-secondary">
              Every project is different, so exact deliverables are confirmed in
              your written proposal. These are the building blocks we most often
              include.
            </p>

            <ul className="mt-7 divide-y divide-line border-y border-line">
              {service.deliverables.map((deliverable, index) => (
                <li
                  key={deliverable.name}
                  className="grid gap-2 py-5 sm:grid-cols-[2.75rem_minmax(0,1fr)] sm:gap-4"
                >
                  <span
                    className="font-mono text-sm font-medium text-brand"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-content">
                      {deliverable.name}
                    </h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-content-secondary">
                      {deliverable.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside
            className="h-fit rounded-2xl border border-line bg-surface-secondary p-6 sm:p-7 lg:sticky lg:top-28"
            aria-labelledby="service-tech-heading"
          >
            <h2
              id="service-tech-heading"
              className="text-lg font-semibold tracking-[-0.015em] text-content"
            >
              Technology &amp; engineering notes
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.tech.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-white px-3 py-1.5 font-mono text-xs font-medium text-content-secondary"
                >
                  {item}
                </li>
              ))}
            </ul>
            {service.technicalNotes.length > 0 && (
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {service.technicalNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-content-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            )}
            <Button
              href={`/contact?service=${service.id}`}
              variant="dark"
              className="mt-6 w-full"
            >
              Request a proposal
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <p className="mt-3 text-xs leading-relaxed text-content-muted">
              Or email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-content underline underline-offset-2"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </aside>
        </div>
      </Section>

      {/* Related work */}
      {studies.length > 0 && (
        <Section
          id="related-work"
          tone="secondary"
          aria-labelledby="service-work-heading"
          className="scroll-mt-20"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="service-work-heading"
              eyebrow="Related work"
              title="See this capability in production."
              description="Real client platforms with published screenshots and reported results."
              className="max-w-2xl"
            />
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
          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {studies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </Section>
      )}

      {/* FAQ */}
      <Section
        tone="white"
        aria-labelledby="service-faq-heading"
        className="bg-surface-secondary"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading
            id="service-faq-heading"
            eyebrow="FAQ"
            title={`Questions about ${service.navLabel.toLowerCase()}.`}
            description="Scope, timelines, pricing, ownership and support. If your question is not here, ask us directly."
            size="h3"
            titleClassName="type-h2"
          />
          <Accordion
            items={faqs.map((faq) => ({
              question: faq.question,
              answer: faq.answer,
            }))}
            allowMultiple
            className="border-t border-line"
          />
        </div>
      </Section>

      {/* Other services */}
      <Section tone="white" size="tight" aria-labelledby="other-services-heading">
        <Eyebrow>Explore other services</Eyebrow>
        <h2 id="other-services-heading" className="type-h3 mt-3 text-content">
          Not the only way we can help.
        </h2>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherServices.map((item) => (
            <li key={item.id}>
              <Link
                href={`/services/${item.id}`}
                className="group flex h-full min-h-11 flex-col rounded-2xl border border-line bg-white p-5 transition-[border-color,transform,box-shadow] duration-300 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-soft-md"
              >
                <span className="text-base font-semibold tracking-[-0.01em] text-content group-hover:text-brand-dark">
                  {item.navLabel}
                </span>
                <span className="mt-1.5 text-sm leading-relaxed text-content-secondary">
                  {item.cardBenefit}
                </span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">
                  Learn more
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCTA
        eyebrow={`Start with ${service.navLabel.toLowerCase()}`}
        title="Tell us what needs to change."
        description="Describe the workflow, customer journey or bottleneck. We will reply with next steps and a scoped written proposal covering milestones, timeline and fees."
        primaryHref={`/contact?service=${service.id}`}
        primaryLabel="Start a Project"
      />
    </article>
  );
}
