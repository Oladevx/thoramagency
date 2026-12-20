import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { processStages } from "@/data/site";
import { Button } from "@/components/ui/Button";

/** Dark engineering process section: "From first conversation to production." */
export function ProcessSection() {
  return (
    <section
      className="surface-dark grid-lines-dark bg-[#111113] text-white"
      aria-labelledby="process-heading"
    >
      <Container className="section-y">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <h2 id="process-heading" className="type-h2 mt-4 text-white">
              From first conversation to production.
            </h2>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-content-inverse-muted">
              A clear, visible process with written scope, regular demos and a
              proper handover. You always know what is being built, what comes
              next and what you will receive.
            </p>
          </div>
          <div className="shrink-0">
            <Button href="/contact" variant="inverse" size="md">
              Start a Project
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
          </div>
        </div>

        <ProcessTimeline stages={processStages} className="mt-12 lg:mt-16" />

        <p className="mt-10 border-t border-white/10 pt-5 text-sm text-content-inverse-muted">
          Published engagement estimates: 7–10 days for a Turnkey Business Engine,
          10–14 days for a Bespoke Web &amp; Portal Build and 14–21 days for
          Mobile App &amp; AI Automation. Final timelines are confirmed in your
          written proposal.
        </p>
      </Container>
    </section>
  );
}
