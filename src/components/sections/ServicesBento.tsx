import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { servicesData } from "@/data/services";

/** Homepage services bento: five capabilities with custom illustrations. */
export function ServicesBento() {
  const [business, platforms, mobile, automation, strategy] = servicesData;

  return (
    <Section id="services" tone="white" aria-labelledby="services-heading">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="services-heading"
          eyebrow="What we do"
          title="Five ways we help you build a better business."
          description="Start with the operational bottleneck, the customer journey or a blank page. Each engagement is scoped around the outcome you need."
          className="max-w-2xl"
        />
        <Link
          href="/services"
          className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          <span>Explore all services</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        <ServiceCard
          service={business}
          showIllustration
          className="md:col-span-1 lg:col-span-3"
        />
        <ServiceCard
          service={platforms}
          showIllustration
          className="md:col-span-1 lg:col-span-3"
        />
        <ServiceCard service={mobile} className="lg:col-span-2" />
        <ServiceCard service={automation} className="lg:col-span-2" />
        <ServiceCard service={strategy} className="lg:col-span-2" />
      </div>

      <p className="mt-6 text-sm text-content-muted">
        Not sure which fits?{" "}
        <Link
          href="/contact"
          className="font-semibold text-brand underline decoration-brand/25 underline-offset-4 hover:decoration-brand"
        >
          Describe the problem
        </Link>{" "}
        and we will recommend a starting point.
      </p>
    </Section>
  );
}
