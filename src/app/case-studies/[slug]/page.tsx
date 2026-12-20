import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { ProductGallery } from "@/components/ui/ProductGallery";
import { Testimonial } from "@/components/Testimonial";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { SolutionIllustration } from "@/components/illustrations/SolutionIllustration";
import { FinalCTA } from "@/components/FinalCTA";
import {
  caseStudiesData,
  getCaseStudy,
  getRelatedCaseStudies,
  categoryLabel,
} from "@/data/caseStudies";
import { siteConfig } from "@/data/site";

interface CaseStudyPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return caseStudiesData.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const study = getCaseStudy(params.slug);
  if (!study) return { title: "Case study not found" };

  const description =
    study.seoDescription || study.summary.slice(0, 158);

  return {
    title: `${study.shortTitle} Case Study — ${study.industry}`,
    description,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      type: "article",
      title: `${study.title} — Thoram Group`,
      description,
      url: `/case-studies/${study.slug}`,
      images: study.image
        ? [
            {
              url: study.image.src,
              width: study.image.width,
              height: study.image.height,
              alt: study.image.alt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: study.image ? "summary_large_image" : "summary",
      title: `${study.shortTitle} Case Study — Thoram Group`,
      description,
      images: study.image ? [study.image.src] : undefined,
    },
  };
}

export default function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();

  const related = getRelatedCaseStudies(study.slug, 3);
  const gallery = study.gallery && study.gallery.length > 0 ? study.gallery : [];
  const primaryImage = study.image || gallery[0];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: `${siteConfig.url}/case-studies`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: study.shortTitle,
        item: `${siteConfig.url}/case-studies/${study.slug}`,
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
                  href="/case-studies"
                  className="inline-flex min-h-11 items-center rounded px-1 hover:text-content"
                >
                  Case Studies
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-content-muted" />
              </li>
              <li
                aria-current="page"
                className="inline-flex min-h-11 items-center px-1 font-medium text-content"
              >
                {study.shortTitle}
              </li>
            </ol>
          </nav>

          <div className="mt-7 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {study.categories.map((category) => (
                <Badge key={category} tone="brand">
                  {categoryLabel(category)}
                </Badge>
              ))}
              <span className="text-sm font-medium text-content-secondary">
                {study.industry}
              </span>
            </div>
            <h1 className="type-h1 mt-4 text-content">{study.title}</h1>
            <p className="type-lead mt-5">{study.summary}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href="/contact" size="lg" variant="dark" className="w-full sm:w-auto">
                <span>Build a similar system</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              {study.liveUrl && (
                <Button
                  href={study.liveUrl}
                  external
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Visit live product</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}
              <Link
                href={`/contact?service=${study.serviceId}`}
                className="group inline-flex min-h-11 items-center justify-center gap-1.5 px-2 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                <span>Discuss a project like this</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <dl className="mt-9 grid gap-4 border-t border-brand/15 pt-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-content-muted">Client</dt>
              <dd className="mt-1 font-semibold text-content">{study.client}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-content-muted">Industry</dt>
              <dd className="mt-1 font-semibold text-content">{study.industry}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-content-muted">Services</dt>
              <dd className="mt-1 font-semibold text-content">
                {study.categories.includes("mobile")
                  ? "Mobile products"
                  : study.categories.includes("web")
                  ? "Customer platforms & business systems"
                  : "Business systems"}
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* Primary visual */}
      <section className="border-b border-line bg-surface-secondary py-10 sm:py-14">
        <Container>
          <figure className="m-0">
            {primaryImage ? (
              <BrowserFrame
                label={`${study.shortTitle} — product screenshot`}
                className="mx-auto max-w-5xl shadow-soft-lg"
              >
                <div className="p-1.5 sm:p-2.5">
                  <img
                    src={primaryImage.src}
                    alt={primaryImage.alt}
                    width={primaryImage.width}
                    height={primaryImage.height}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="block h-auto w-full rounded-lg"
                  />
                </div>
              </BrowserFrame>
            ) : (
              <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-line bg-white p-3 shadow-soft-md sm:p-4">
                <SolutionIllustration type="lead-routing" />
              </div>
            )}
            <figcaption className="mx-auto mt-3 max-w-5xl text-xs leading-relaxed text-content-muted">
              {primaryImage
                ? `${study.shortTitle} interface as delivered.`
                : "Illustrative workflow showing how buyer inquiries are routed to sales agents. No public screenshot is available for this client platform."}
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Overview, challenge, solution */}
      <Section tone="white" aria-labelledby="overview-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
          <div>
            <div className="lg:sticky lg:top-28">
              <Eyebrow>Overview</Eyebrow>
              <h2 id="overview-heading" className="type-h2 mt-4 text-content">
                The challenge and what changed.
              </h2>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-content-secondary">
                {study.summary}
              </p>
              <Button
                href={`/contact?service=${study.serviceId}`}
                variant="outline"
                className="mt-6"
              >
                Build a similar system
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.015em] text-content">
                The challenge
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-content-secondary">
                {study.challenge}
              </p>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="text-xl font-semibold tracking-[-0.015em] text-content">
                The solution
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-content-secondary">
                {study.solution}
              </p>
            </div>

            {/* Capabilities */}
            <div className="border-t border-line pt-8">
              <h3 className="text-xl font-semibold tracking-[-0.015em] text-content">
                Key capabilities
              </h3>
              <ul className="mt-4 space-y-3">
                {study.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success"
                    >
                      <Check className="h-3 w-3" strokeWidth={2.6} />
                    </span>
                    <span className="text-[0.9375rem] leading-relaxed text-content-secondary">
                      {capability}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Results */}
      <Section tone="brand" aria-labelledby="results-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <SectionHeading
            id="results-heading"
            eyebrow="Results"
            title="What the work delivered."
            description="Reported outcomes from the project. These are client-reported results, not a guarantee of future performance."
            size="h3"
            titleClassName="type-h2"
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {study.impact.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-line bg-white p-6"
              >
                <span
                  aria-hidden="true"
                  className="mb-4 block h-1 w-8 rounded-full bg-brand"
                />
                <p className="text-[0.9375rem] font-medium leading-relaxed text-content">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Gallery + tech + testimonial */}
      {(gallery.length > 1 || study.tech.length > 0 || study.testimonial) && (
        <Section tone="white" aria-labelledby="gallery-heading">
          {gallery.length > 1 && (
            <div>
              <SectionHeading
                id="gallery-heading"
                eyebrow="Screenshots"
                title="Inside the product."
                description="Click any screenshot to open it at full size. Use the arrow keys to step through the gallery."
                size="h3"
                titleClassName="type-h2"
                className="max-w-2xl"
              />
              <div className="mt-8">
                <ProductGallery
                  images={gallery}
                  name={study.shortTitle}
                  chromeLabel={`${study.shortTitle} — screenshots`}
                />
              </div>
            </div>
          )}

          {(study.tech.length > 0 || study.testimonial) && (
            <div
              className={[
                "grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16",
                gallery.length > 1 ? "mt-16 border-t border-line pt-14" : "",
              ].join(" ")}
            >
              <div>
                {study.tech.length > 0 && (
                  <>
                    <h2 className="text-xl font-semibold tracking-[-0.015em] text-content">
                      Technology
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                      The stack used to design, build and run this platform.
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {study.tech.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-line bg-surface-secondary px-3 py-1.5 font-mono text-[0.8125rem] font-medium text-content-secondary"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {study.liveUrl && (
                  <div className="mt-7">
                    <h2 className="text-xl font-semibold tracking-[-0.015em] text-content">
                      Live product
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                      Explore the delivered platform for yourself.
                    </p>
                    <Button
                      href={study.liveUrl}
                      external
                      variant="outline"
                      className="mt-4"
                    >
                      Try the live demo
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                )}
              </div>

              {study.testimonial && (
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.015em] text-content">
                    In the client&rsquo;s words
                  </h2>
                  <Testimonial
                    quote={study.testimonial.quote}
                    author={study.testimonial.author}
                    role={study.testimonial.role}
                    context={study.shortTitle}
                    className="mt-4"
                  />
                </div>
              )}
            </div>
          )}
        </Section>
      )}

      {/* Related case studies */}
      {related.length > 0 && (
        <Section tone="secondary" aria-labelledby="related-heading">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="related-heading"
              eyebrow="Keep exploring"
              title="More of our work."
              description="Other delivered platforms with published screenshots and results."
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
          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <CaseStudyCard key={item.slug} study={item} />
            ))}
          </div>
        </Section>
      )}

      <FinalCTA
        eyebrow="Start a project"
        title="Need a system like this for your business?"
        description="Tell us what is slowing your team down or where customers are slipping away. We will reply with clear next steps and a scoped written proposal."
        primaryHref={`/contact?service=${study.serviceId}`}
        primaryLabel="Build a similar system"
      />
    </article>
  );
}
