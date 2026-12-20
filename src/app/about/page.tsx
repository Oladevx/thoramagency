import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/FinalCTA";
import { differentiators, processStages, siteConfig, defaultOgImage, defaultOgImagePath } from "@/data/site";
import { servicesData } from "@/data/services";
import { showcaseItems } from "@/data/showcase";
import { caseStudiesData } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: "About — Product Engineering & Technology Studio",
  description:
    "Thoram Group is a product engineering and technology studio based in Lagos, Nigeria, working globally. We design and build business systems, customer platforms, mobile apps and AI automation.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Thoram Group — Product Engineering & Technology Studio",
    description:
      "We build business systems, customer platforms, mobile apps and AI automation around how your organisation actually works. Lagos, Nigeria · Working Globally.",
    url: "/about",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Thoram Group",
    description:
      "A product engineering and technology studio. Lagos, Nigeria · Working Globally.",
    images: [defaultOgImagePath],
  },
};

const platformNames = Array.from(
  new Set(
    [
      ...caseStudiesData.map((study) => study.shortTitle),
      ...showcaseItems.map((item) => item.name),
    ].filter(Boolean)
  )
);

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-brand-soft">
        <Container className="hero-pad">
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <div className="max-w-3xl">
              <Eyebrow>About Thoram Group</Eyebrow>
              <h1 className="type-h1 mt-4 text-content">
                A product engineering studio focused on how your business
                actually works.
              </h1>
              <p className="type-lead mt-5">
                We design and build business systems, customer platforms,
                mobile apps and AI automation. Not strategy decks handed over
                to someone else — working software, scoped clearly and built
                with the people who will use it.
              </p>
            </div>
            <div className="border-t border-brand/15 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <dl className="grid grid-cols-2 gap-6 text-sm">
                <div>
                  <dt className="text-content-muted">Based in</dt>
                  <dd className="mt-1 text-base font-semibold text-content">
                    Lagos, Nigeria
                  </dd>
                </div>
                <div>
                  <dt className="text-content-muted">Working</dt>
                  <dd className="mt-1 text-base font-semibold text-content">
                    Globally
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-content-muted">What we do</dt>
                  <dd className="mt-1 text-base font-semibold text-content">
                    Product engineering &amp; technology
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* Studio story */}
      <Section tone="white" aria-labelledby="story-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <Eyebrow>The studio</Eyebrow>
            <h2 id="story-heading" className="type-h2 mt-4 text-content">
              Software is only useful if it fits the work.
            </h2>
          </div>
          <div className="space-y-5 text-[1.0625rem] leading-relaxed text-content-secondary">
            <p>
              Off-the-shelf tools rarely match how a business really runs. And
              custom software has a reputation for running late, drifting in
              scope and arriving as something the team never asked for. Thoram
              Group exists to close that gap.
            </p>
            <p>
              We start with the operational problem: an enquiry that never
              reaches the right person, a report that takes two weeks, a
              customer journey that breaks between channels. Then we choose
              the right route — a proven turnkey system configured for your
              operation, or a custom build shaped from the ground up.
            </p>
            <p>
              From there, the work is engineered in visible milestones. You
              see the software as it takes shape, test it in staging and
              approve the scope, timeline and fees in writing before
              development begins.
            </p>
            <p>
              We work with organisations across education, real estate,
              healthcare, hospitality, financial services and consumer brands.
              Our team is based in Lagos, Nigeria, and works with clients
              globally.
            </p>
          </div>
        </div>
      </Section>

      {/* Platforms */}
      <Section tone="secondary" aria-labelledby="platforms-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <SectionHeading
            id="platforms-heading"
            eyebrow="Platforms we have built"
            title="Products live in the real world."
            description="A selection of the platforms and systems behind our published case studies. Open any case study to see the challenge, the build and the reported results."
          />
          <div>
            <ul className="flex flex-wrap gap-2.5">
              {platformNames.map((name) => (
                <li
                  key={name}
                  className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-content"
                >
                  {name}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Link
                href="/case-studies"
                className="group flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 ease-smooth hover:border-line-strong hover:shadow-soft-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span>
                  <span className="block text-base font-semibold text-content">
                    Explore case studies
                  </span>
                  <span className="mt-0.5 block text-sm text-content-secondary">
                    Challenge, solution and results
                  </span>
                </span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-brand transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/products"
                className="group flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 ease-smooth hover:border-line-strong hover:shadow-soft-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span>
                  <span className="block text-base font-semibold text-content">
                    View our products
                  </span>
                  <span className="mt-0.5 block text-sm text-content-secondary">
                    Live platforms and productised solutions
                  </span>
                </span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-brand transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Principles */}
      <Section tone="white" aria-labelledby="principles-heading">
        <SectionHeading
          id="principles-heading"
          eyebrow="How we work"
          title="Six principles we do not trade away."
          description="They shape how every project is scoped, engineered and handed over."
          className="max-w-2xl"
        />
        <ol className="mt-10 grid gap-x-12 gap-y-0 md:grid-cols-2">
          {differentiators.map((item) => (
            <li
              key={item.number}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-line py-6"
            >
              <span
                className="font-mono text-sm font-medium text-brand"
                aria-hidden="true"
              >
                {item.number}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-content">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-content-secondary">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* What we do */}
      <Section tone="secondary" aria-labelledby="capabilities-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <Eyebrow>What we build</Eyebrow>
            <h2 id="capabilities-heading" className="type-h2 mt-4 text-content">
              Five capabilities, one team.
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-content-secondary">
              Most projects combine more than one. We scope them together so
              the system works as a whole rather than a set of disconnected
              parts.
            </p>
            <Button
              href="/services"
              variant="outline"
              className="mt-6"
            >
              Explore services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {servicesData.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services/${service.id}`}
                  className="group flex items-start justify-between gap-6 py-5 focus-visible:outline-none"
                >
                  <span className="min-w-0">
                    <span className="block text-base font-semibold text-content transition-colors group-hover:text-brand">
                      {service.navLabel}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-content-secondary">
                      {service.cardBenefit}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 text-content-muted transition-[color,transform] duration-200 ease-smooth group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Process */}
      <Section tone="brand" aria-labelledby="process-heading">
        <SectionHeading
          id="process-heading"
          eyebrow="From first conversation to production"
          title="A process built to reduce uncertainty."
          description="Four stages, each with a clear deliverable and a decision point before the next begins."
          className="max-w-2xl"
        />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processStages.map((stage) => (
            <li
              key={stage.number}
              className="flex flex-col rounded-2xl border border-line bg-white p-6"
            >
              <span
                className="font-mono text-sm font-medium text-brand"
                aria-hidden="true"
              >
                {stage.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-content">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                {stage.whatHappens}
              </p>
              <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-sm leading-relaxed text-content">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-success"
                  aria-hidden="true"
                />
                <span>
                  <span className="font-semibold">You receive: </span>
                  {stage.youReceive}
                </span>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-content-secondary">
          Want to talk through a project before committing? Send a brief
          through the{" "}
          <Link
            href="/contact"
            className="font-semibold text-brand underline underline-offset-2 hover:text-brand-dark"
          >
            contact page
          </Link>{" "}
          or email{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-semibold text-content underline underline-offset-2 hover:text-brand"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </Section>

      <FinalCTA
        eyebrow="Start a conversation"
        title="Tell us what your business needs to do better."
        description="Share the workflow, product idea or bottleneck. We will reply with next steps and a scoped written proposal covering deliverables, milestones, timeline and fees."
        primaryHref="/contact"
        primaryLabel="Start a Project"
      />
    </>
  );
}
