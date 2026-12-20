import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/ProductCard";
import { FinalCTA } from "@/components/FinalCTA";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { liveProducts, solutionProducts } from "@/data/products";
import { defaultOgImage } from "@/data/site";

export const metadata: Metadata = {
  title: "Products — Live Platforms & Productised Solutions",
  description:
    "Explore Thoram Group software: EduThoramOS school management, Scale Wealth brokerage CRM, Manna Bible, CareFlow, DirectStay and more. See screenshots, capabilities, live demos and case studies.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products — Thoram Group",
    description:
      "Live platforms and productised solutions for schools, real estate, healthcare, hospitality, mobile and operations teams.",
    url: "/products",
    images: [defaultOgImage],
  },
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-brand-soft">
        <Container className="hero-pad">
          <div className="max-w-3xl">
            <Eyebrow>Products</Eyebrow>
            <h1 className="type-h1 mt-4 text-content">
              Proven software platforms, ready to adapt to your business.
            </h1>
            <p className="type-lead mt-5 max-w-2xl">
              Start with a system already built and tested in production, or use
              one as the foundation for a tailored build. Every product is
              configured around your workflows, roles and data.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="#live-products" size="lg" className="w-full sm:w-auto">
                <span>See live products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="outline" size="lg" className="w-full sm:w-auto">
                <span>Discuss your requirements</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Live products */}
      <Section id="live-products" tone="white" aria-labelledby="live-products-heading">
        <SectionHeading
          id="live-products-heading"
          eyebrow="Live products and client platforms"
          title="Built, launched and in use."
          description="Production platforms with real screenshots, live demos where available and case studies for delivered client work."
          className="max-w-2xl"
        />
        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {liveProducts.map((product) => (
            <ScrollReveal key={product.id}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-content-muted">
          Also delivered for clients: D-Wealth CRM (admissions pipeline) and
          Nissie Shelters (property portal and lead routing).{" "}
          <Link
            href="/case-studies"
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            View case studies
          </Link>
          .
        </p>
      </Section>

      {/* Productised solutions */}
      <Section tone="secondary" aria-labelledby="solutions-heading">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="solutions-heading"
            eyebrow="Productised solutions"
            title="Purpose-built systems for specific industries."
            description="Available as configured implementations with customisation where your operation needs it. No public case study has been published for these solutions yet — talk to us for a walkthrough."
            className="max-w-2xl"
          />
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutionProducts.map((product) => (
            <ProductCard key={product.id} product={product} showBenefits={false} />
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Check className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-content">
                Need something built around your own workflow?
              </p>
              <p className="mt-1 text-sm text-content-secondary">
                We also design and build bespoke web platforms, portals, mobile
                apps and automation from scratch.
              </p>
            </div>
          </div>
          <Button href="/services" variant="outline" className="shrink-0">
            Explore custom services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>

      {/* Product comparison note */}
      <Section tone="white" size="tight" aria-labelledby="choose-heading">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Live product",
              text: "A platform already operating in production. Most have published screenshots and case-study evidence, and you can try available demos before talking to us.",
              badge: "Live product",
              tone: "success" as const,
            },
            {
              title: "Productised solution",
              text: "A defined system built for a common industry workflow. Configuration is shaped around your team, and additional requirements are scoped in writing.",
              badge: "Productised solution",
              tone: "brand" as const,
            },
            {
              title: "Bespoke build",
              text: "A custom platform designed from your workflow up — ideal when off-the-shelf systems do not fit how your business actually operates.",
              badge: "Custom engineering",
              tone: "outline" as const,
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-line pt-5">
              <Badge tone={item.tone}>{item.badge}</Badge>
              <h2 id={item.title === "Live product" ? "choose-heading" : undefined} className="mt-3 text-lg font-semibold text-content">
                {item.title}
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-content-secondary">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <FinalCTA
        eyebrow="Not sure which product fits?"
        title="Tell us how your business works. We will point you to the right starting point."
        description="Whether that is one of our live products, a productised solution or a custom build, we will give you a straight recommendation and a scoped written proposal."
        primaryHref="/contact"
        primaryLabel="Start a Project"
      />
    </>
  );
}
