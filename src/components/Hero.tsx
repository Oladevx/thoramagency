import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ProductSelector } from "@/components/ui/ProductSelector";
import { ClientLogoStrip } from "@/components/ClientLogoStrip";
import { heroShowcaseItems } from "@/data/showcase";

/** Homepage hero: headline + manual product switcher (works without JS for the first product). */
export function Hero() {
  return (
    <section className="hero-surface relative overflow-hidden border-b border-line">
      <Container className="hero-pad relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:gap-10 xl:gap-14">
          {/* Copy */}
          <div className="min-w-0">
            <Eyebrow>Product engineering &amp; technology studio</Eyebrow>
            <h1 className="type-hero mt-5 text-content">
              Software that moves your business{" "}
              <span className="text-brand">forward.</span>
            </h1>
            <p className="type-lead mt-5 max-w-[34rem] sm:mt-6">
              We design and build business systems, customer platforms, mobile
              apps and AI automation — dependable software shaped around how
              your organisation actually works.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/contact" size="lg" className="w-full sm:w-auto">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/case-studies"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-content-secondary">
              {[
                "Written scope before build",
                "Source-code handover on custom builds",
                "Teams in Lagos, working globally",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Product selector */}
          <div className="min-w-0">
            <ProductSelector items={heroShowcaseItems} />
          </div>
        </div>
      </Container>

      {/* Selected clients strip */}
      <div className="border-t border-line bg-white/70">
        <Container className="flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <ClientLogoStrip />
          <Link
            href="/products"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            <span>Explore all products</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Container>
      </div>
    </section>
  );
}
