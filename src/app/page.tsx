import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { StatsSection } from "@/components/sections/StatsSection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { FeaturedCaseStudies } from "@/components/sections/FeaturedCaseStudies";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { WhyThoram } from "@/components/sections/WhyThoram";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/FinalCTA";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { showcaseItems } from "@/data/showcase";
import { siteConfig, defaultOgImage } from "@/data/site";

export const metadata: Metadata = {
  title: "Thoram Group — Product Engineering & Technology Studio",
  description:
    "Thoram Group designs and builds business systems, customer platforms, mobile apps and AI automation. See live products, real case studies, clear packages and a transparent engineering process.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Thoram Group — Product Engineering & Technology Studio",
    description:
      "Software that moves your business forward. Business systems, customer platforms, mobile apps and AI automation from Thoram Group.",
    url: "/",
    images: [defaultOgImage],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon.png`,
  email: siteConfig.email,
  telephone: `+${siteConfig.whatsappNumber}`,
  description: siteConfig.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: siteConfig.email,
    telephone: `+${siteConfig.whatsappNumber}`,
    availableLanguage: ["English"],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, first-party structured data — no user input is interpolated.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <Hero />

      <StatsSection />

      <ScrollReveal>
        <ProductShowcase items={showcaseItems} />
      </ScrollReveal>

      <ScrollReveal>
        <ServicesBento />
      </ScrollReveal>

      <ScrollReveal>
        <FeaturedCaseStudies />
      </ScrollReveal>

      <ProcessSection />

      <ScrollReveal>
        <PackagesSection />
      </ScrollReveal>

      <ScrollReveal>
        <WhyThoram />
      </ScrollReveal>

      <ScrollReveal>
        <TestimonialsSection />
      </ScrollReveal>

      <ScrollReveal>
        <FAQSection
          tone="secondary"
          title="Questions, answered plainly."
          description="Scope, timelines, pricing, ownership and support — the things clients usually ask before the first call."
        />
      </ScrollReveal>

      <FinalCTA />
    </>
  );
}
