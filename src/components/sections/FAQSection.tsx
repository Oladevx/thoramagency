import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { generalFaqs, type FaqItem } from "@/data/site";

interface FAQSectionProps {
  items?: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Show a link to the contact page beside the heading. */
  showContactLink?: boolean;
  tone?: "white" | "secondary";
  className?: string;
}

export function FAQSection({
  items = generalFaqs,
  eyebrow = "Frequently asked questions",
  title = "Answers before you get in touch.",
  description = "Straight answers on scope, timelines, pricing, ownership and support. If your question is not here, ask us directly.",
  showContactLink = true,
  tone = "white",
  className,
}: FAQSectionProps) {
  return (
    <Section
      id="faq"
      tone={tone}
      aria-labelledby="faq-heading"
      className={className}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="faq-heading"
              eyebrow={eyebrow}
              title={title}
              description={description}
              size="h3"
              titleClassName="type-h2"
            />
            {showContactLink && (
              <Link
                href="/contact"
                className="group mt-6 inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                <span>Ask us a question</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>
        <Accordion
          items={items.map((faq) => ({ question: faq.question, answer: faq.answer }))}
          allowMultiple
          className="border-t border-line"
        />
      </div>
    </Section>
  );
}
