import Link from "next/link";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { Eyebrow } from "./ui/Eyebrow";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";
import { whatsappHref } from "@/data/site";

interface FinalCTAProps {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  /** Small reassurance line under the buttons. */
  note?: string;
}

export function FinalCTA({
  eyebrow = "Start a project",
  title = "Have a system worth building?",
  description = "Tell us what you are trying to build, fix or automate. We will review the problem and reply with clear next steps — and a scoped proposal if we are the right fit.",
  primaryHref = "/contact",
  primaryLabel = "Start a Project",
  note = "No obligation. Scope, milestones, timeline and fees are agreed in writing before any work begins.",
}: FinalCTAProps) {
  return (
    <section
      className="surface-dark relative overflow-hidden bg-[#15102B] text-white"
      aria-labelledby="final-cta-heading"
    >
      {/* Restrained brand tint: flat deep purple, no glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(91,50,230,0.38),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <Container className="relative py-20 text-center sm:py-24 lg:py-28">
        <Eyebrow className="justify-center">{eyebrow}</Eyebrow>
        <h2 id="final-cta-heading" className="type-h2 mx-auto mt-4 max-w-3xl text-white">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-content-inverse-muted">
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={primaryHref} variant="inverse" size="lg" className="w-full sm:w-auto">
            <span>{primaryLabel}</span>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
              <path
                d="M4 12 12 4M5.5 4H12v6.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Button>
          <Button
            href={whatsappHref()}
            variant="inverse-outline"
            size="lg"
            external
            className="w-full sm:w-auto"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            <span>Chat on WhatsApp</span>
          </Button>
        </div>
        <p className="mx-auto mt-6 max-w-xl text-sm text-content-inverse-muted">{note}</p>
        <p className="mt-1 text-sm text-content-inverse-muted">
          Prefer to browse first?{" "}
          <Link href="/case-studies" className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            See our case studies
          </Link>
        </p>
      </Container>
    </section>
  );
}
