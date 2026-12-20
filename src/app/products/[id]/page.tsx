import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { ProductGallery } from "@/components/ui/ProductGallery";
import { Testimonial } from "@/components/Testimonial";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { ProductCard } from "@/components/ProductCard";
import { SolutionIllustration } from "@/components/illustrations/SolutionIllustration";
import { FinalCTA } from "@/components/FinalCTA";
import { products, getProduct, getProductFaqs } from "@/data/products";
import { getCaseStudy } from "@/data/caseStudies";
import { siteConfig } from "@/data/site";

interface ProductPageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

function truncate(text: string, max = 158) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProduct(params.id);
  if (!product) return { title: "Product not found" };

  const description = truncate(`${product.tagline} ${product.description}`);
  const image = product.images[0];

  return {
    title: `${product.name} — ${product.category}`,
    description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      type: "website",
      title: `${product.name} — ${product.category}`,
      description,
      url: `/products/${product.id}`,
      images: image
        ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — ${product.category}`,
      description,
      images: image ? [image.src] : undefined,
    },
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = getProduct(params.id);
  if (!product) notFound();

  const caseStudy = product.caseStudySlug ? getCaseStudy(product.caseStudySlug) : undefined;
  const faqs = getProductFaqs(product).map((faq) => ({
    question: faq.question,
    answer: faq.answer,
  }));
  const related = products
    .filter((item) => item.id !== product.id && item.kind === product.kind)
    .slice(0, 3);
  const relatedFallback =
    related.length > 0 ? related : products.filter((item) => item.id !== product.id).slice(0, 3);

  const hasIntegrations = product.integrations.length > 0;
  const hasTech = product.tech.length > 0;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Products", item: `${siteConfig.url}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${siteConfig.url}/products/${product.id}`,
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
                <Link href="/" className="inline-flex min-h-11 items-center rounded px-1 hover:text-content">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-content-muted" />
              </li>
              <li>
                <Link href="/products" className="inline-flex min-h-11 items-center rounded px-1 hover:text-content">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-content-muted" />
              </li>
              <li aria-current="page" className="inline-flex min-h-11 items-center px-1 font-medium text-content">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid items-start gap-9 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={product.kind === "live" ? "success" : "brand"} dot>
                  {product.kindLabel}
                </Badge>
                <span className="text-sm font-medium text-content-secondary">
                  {product.category}
                </span>
              </div>
              <h1 className="type-h1 mt-4 text-content">{product.name}</h1>
              {product.aka && (
                <p className="mt-2 text-sm text-content-muted">
                  Also referred to as {product.aka}
                </p>
              )}
              <p className="type-lead mt-4 text-content">{product.tagline}</p>
              <p className="mt-4 text-base leading-relaxed text-content-secondary">
                {product.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {product.demoUrl && (
                  <Button href={product.demoUrl} external size="lg" className="w-full sm:w-auto">
                    <span>Try the live demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                )}
                <Button
                  href={`/contact?product=${product.id}`}
                  variant={product.demoUrl ? "outline" : "primary"}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Discuss this product</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                {caseStudy && (
                  <Link
                    href={`/case-studies/${caseStudy.slug}`}
                    className="group inline-flex min-h-11 items-center justify-center gap-1.5 px-2 text-[0.9375rem] font-semibold text-brand hover:text-brand-dark"
                  >
                    Read the case study
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </div>

              <dl className="mt-7 grid gap-4 border-t border-brand/15 pt-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-content">Who it is for</dt>
                  <dd className="mt-1 text-content-secondary">{product.targetIndustry}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-content">Starting point</dt>
                  <dd className="mt-1 text-content-secondary">
                    {product.kind === "live"
                      ? "Configured deployment or tailored build"
                      : "Configured implementation, scoped in writing"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="min-w-0">
              {product.images.length > 0 ? (
                <ProductGallery
                  images={product.images}
                  name={product.name}
                  chromeLabel={`${product.name} · product screenshots`}
                />
              ) : (
                <figure className="m-0">
                  <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft-md">
                    <SolutionIllustration type={product.illustration} />
                  </div>
                  <figcaption className="mt-3 text-sm leading-relaxed text-content-secondary">
                    Illustrative workflow visual. No public screenshot is available
                    for this solution yet — ask us for a walkthrough.
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Problem + how it works */}
      <Section tone="white" aria-labelledby="problem-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <Eyebrow>The problem</Eyebrow>
            <h2 id="problem-heading" className="type-h2 mt-4 text-content">
              Built to remove a specific bottleneck.
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-content-secondary">
              {product.problem}
            </p>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-content-secondary">
              {product.positioning}
            </p>
          </div>

          <div>
            <h2 className="type-h3 text-content">How it works</h2>
            <ol className="mt-6 space-y-0">
              {product.howItWorks.map((step, index) => (
                <li
                  key={step.title}
                  className="grid gap-2 border-t border-line py-5 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:gap-4"
                >
                  <span className="font-mono text-sm font-medium text-brand" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-content">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-content-secondary">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* Capabilities + benefits */}
      <Section tone="secondary" aria-labelledby="capabilities-heading">
        <SectionHeading
          id="capabilities-heading"
          eyebrow="Capabilities"
          title="What the system does."
          description={
            product.kind === "live"
              ? "Core modules included in the platform, configured around your operation during onboarding."
              : "Core modules in the solution. Specific requirements are confirmed in your written proposal."
          }
          className="max-w-2xl"
        />

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {product.capabilities.map((capability) => (
            <div
              key={capability.title}
              className="rounded-2xl border border-line bg-white p-6"
            >
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-content">
                {capability.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-content-secondary">
                {capability.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-line pt-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <Eyebrow>Benefits</Eyebrow>
            <h2 className="type-h3 mt-3 text-content">What your team gets.</h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {product.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                  <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                </span>
                <span className="text-[0.9375rem] leading-relaxed text-content-secondary">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Integrations, technology & commercial information */}
      <Section tone="white" aria-labelledby="commercial-heading">
        <div
          className={
            hasIntegrations || hasTech
              ? "grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16"
              : "max-w-2xl"
          }
        >
          {(hasIntegrations || hasTech) && (
            <div className="grid gap-9 sm:grid-cols-2">
              {hasIntegrations && (
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.015em] text-content">
                    Integrations
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                    Connects with the tools your team already uses. Specific
                    integrations are confirmed during discovery.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {product.integrations.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-surface-secondary px-3 py-1.5 text-sm font-medium text-content"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {hasTech && (
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.015em] text-content">
                    Technology
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                    The stack used to build and run this product.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {product.tech.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-surface-secondary px-3 py-1.5 font-mono text-[0.8125rem] font-medium text-content-secondary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

            <aside
              className="rounded-2xl border border-line bg-surface-secondary p-6 sm:p-7"
              aria-labelledby="commercial-heading"
            >
              <Eyebrow>Commercial information</Eyebrow>
              <h2 id="commercial-heading" className="type-card mt-3 text-content">
                Pricing, timeline and next steps
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
                {product.pricingNote}
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
                {product.timelineNote}
              </p>
              <Button href={`/contact?product=${product.id}`} variant="dark" className="mt-5 w-full">
                Start a project enquiry
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <p className="mt-3 text-xs text-content-muted">
                Prefer to talk first? Email{" "}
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

      {/* Case study or testimonial */}
      {caseStudy && (
        <Section tone="brand" aria-labelledby="product-casestudy-heading">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-12">
            <div>
              <SectionHeading
                id="product-casestudy-heading"
                eyebrow="Case study"
                title={caseStudy.title}
                description={caseStudy.summary}
                size="h3"
                titleClassName="type-h3"
              />
              <div className="mt-6">
                <Button href={`/case-studies/${caseStudy.slug}`} variant="dark">
                  Read the full case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
            {caseStudy.testimonial ? (
              <Testimonial
                quote={caseStudy.testimonial.quote}
                author={caseStudy.testimonial.author}
                role={caseStudy.testimonial.role}
              />
            ) : (
              <CaseStudyCard study={caseStudy} />
            )}
          </div>
        </Section>
      )}

      {/* FAQ */}
      <Section
        tone={caseStudy ? "white" : "brand"}
        aria-labelledby="product-faq-heading"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHeading
              id="product-faq-heading"
              eyebrow="FAQ"
              title={`Questions about ${product.name}.`}
              description="Commercial terms and scope are always confirmed in writing before work begins."
            />
          </div>
          <Accordion items={faqs} allowMultiple className="border-t border-line" />
        </div>
      </Section>

      {/* Related products */}
      <Section tone="secondary" size="tight" aria-labelledby="related-products-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Keep exploring</Eyebrow>
            <h2 id="related-products-heading" className="type-h3 mt-3 text-content">
              More from our product catalogue
            </h2>
          </div>
          <Link
            href="/products"
            className="group inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand hover:text-brand-dark"
          >
            View all products
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {relatedFallback.map((item) => (
            <ProductCard key={item.id} product={item} showBenefits={false} />
          ))}
        </div>
      </Section>

      <FinalCTA
        eyebrow={product.kind === "live" ? "Configure or adapt this product" : "Scope this solution"}
        title={`Want to see how ${product.name} would work for your team?`}
        description="Share your workflow and requirements. We will recommend the right configuration and send a scoped written proposal with milestones, timeline and fees."
        primaryHref={`/contact?product=${product.id}`}
        primaryLabel="Start a Project"
        note="Your enquiry goes straight to our team. We can also arrange a guided walkthrough before you commit."
      />
    </article>
  );
}
