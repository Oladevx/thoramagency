import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { FinalCTA } from "@/components/FinalCTA";
import { articles } from "@/data/articles";
import { generalFaqs, defaultOgImage } from "@/data/site";

export const metadata: Metadata = {
  title: "Resources — Insights & Frequently Asked Questions",
  description:
    "Read Thoram Group insights on engineering, automation and growth, and find answers to common questions about scope, timelines, ownership and support.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Resources — Thoram Group",
    description:
      "Insights and answers to common questions about working with Thoram Group.",
    url: "/resources",
    images: [defaultOgImage],
  },
};

export default function ResourcesPage() {
  return (
    <>
      <section className="border-b border-line bg-brand-soft">
        <Container className="hero-pad">
          <div className="max-w-3xl">
            <Eyebrow>Resources</Eyebrow>
            <h1 className="type-h1 mt-4 text-content">
              Insights and straight answers.
            </h1>
            <p className="type-lead mt-5">
              Practical notes on engineering, automation and growth, plus the
              questions clients ask before starting a project.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="#insights" size="lg" variant="dark" className="w-full sm:w-auto">
                <span>Read insights</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#faqs" size="lg" variant="outline" className="w-full sm:w-auto">
                <span>Browse FAQs</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Insights */}
      <Section id="insights" tone="white" className="scroll-mt-24" aria-labelledby="resources-insights-heading">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="resources-insights-heading"
            eyebrow="Insights"
            title="Notes from our engineering and growth work."
            description="Short reads on the systems and practices behind modern digital products."
            className="max-w-2xl"
          />
          <Link
            href="/insights"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            <span>View all insights</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-soft-md sm:p-7"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-content-muted">
                <span className="rounded-full bg-brand-soft px-2.5 py-1 font-medium text-brand-dark">
                  {article.category}
                </span>
                <span>{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.015em] text-content">
                <Link
                  href={`/insights/${article.slug}`}
                  className="rounded-sm transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <span className="after:absolute after:inset-0 after:content-['']">
                    {article.title}
                  </span>
                </Link>
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
                {article.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand">
                Read article
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </article>
          ))}
        </div>
      </Section>

      {/* FAQs */}
      <Section id="faqs" tone="secondary" className="scroll-mt-24" aria-labelledby="resources-faq-heading">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading
            id="resources-faq-heading"
            eyebrow="FAQs"
            title="Common questions, answered plainly."
            description="Scope, timelines, pricing, ownership and support. If your question is not covered, ask us directly."
            size="h3"
            titleClassName="type-h2"
          />
          <Accordion
            items={generalFaqs.map((faq) => ({
              question: faq.question,
              answer: faq.answer,
            }))}
            allowMultiple
            className="border-t border-line"
          />
        </div>
      </Section>

      <FinalCTA
        eyebrow="Start a project"
        title="Still have a question about your project?"
        description="Tell us what you are trying to build, fix or automate. We will reply with next steps and a scoped written proposal."
        primaryHref="/contact"
      />
    </>
  );
}
