import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { differentiators } from "@/data/site";

/** Editorial "Why Thoram Group" section: numbered principles, no card grid. */
export function WhyThoram() {
  return (
    <Section id="why-thoram" tone="secondary" aria-labelledby="why-heading">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Why Thoram Group</Eyebrow>
            <h2 id="why-heading" className="type-h2 mt-4 text-content">
              Your business. Your software. Your ownership.
            </h2>
            <p className="type-lead mt-5">
              We are a small, senior team. You work directly with the people
              designing and building your system, and you keep what we build
              for you — as set out in your agreement.
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
            >
              <span>More about how we work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <ol className="divide-y divide-line border-y border-line">
          {differentiators.map((item) => (
            <li key={item.number} className="grid gap-2 py-6 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-5 sm:py-7">
              <span className="font-mono text-sm font-medium text-brand" aria-hidden="true">
                {item.number}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-content sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-content-secondary">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
