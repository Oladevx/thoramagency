import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/FinalCTA";
import { siteConfig, mailtoHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Careers — Work with Thoram Group",
  description:
    "Interested in working with Thoram Group? We are not advertising specific vacancies on this site right now, but you can send a speculative application to hello@thoramgroup.com.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <section className="border-b border-line bg-brand-soft">
        <Container className="hero-pad">
          <div className="max-w-3xl">
            <Eyebrow>Careers</Eyebrow>
            <h1 className="type-h1 mt-4 text-content">
              Do work that ships and gets used.
            </h1>
            <p className="type-lead mt-5">
              Thoram Group is a product engineering and technology studio based
              in Lagos, Nigeria, working globally. We build business systems,
              customer platforms, mobile apps and automation for organisations
              that depend on them every day.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="section-y-tight">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-line bg-surface-secondary p-7 sm:p-9">
              <h2 className="type-h3 text-content">Current openings</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
                We are not advertising specific vacancies on this website at
                the moment, and this site does not run an automated application
                portal. If you would like to be considered for future work,
                send a speculative application to{" "}
                <a
                  href={mailtoHref("Speculative application — Thoram Group")}
                  className="font-semibold text-content underline underline-offset-2 hover:text-brand"
                >
                  {siteConfig.email}
                </a>{" "}
                with a short introduction, the kind of work you do and a link to
                your portfolio, GitHub or CV.
              </p>
              <ul className="mt-5 space-y-2.5 text-[0.9375rem] leading-relaxed text-content-secondary">
                {[
                  "Tell us which capability you are strongest in: product design, front-end, back-end, mobile or automation.",
                  "Share examples of real software you have designed, built or shipped.",
                  "We will reply if there is a relevant opportunity; we cannot always respond individually to every speculative message.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={mailtoHref("Speculative application — Thoram Group")}
                  external
                  size="lg"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email a speculative application</span>
                </Button>
                <Button href="/about" variant="outline" size="lg">
                  <span>Learn about the studio</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCTA
        eyebrow="Not looking for a role?"
        title="Have a project in mind instead?"
        description="Tell us what your business needs to build, fix or automate. We will reply with clear next steps and a scoped written proposal."
        primaryHref="/contact"
      />
    </>
  );
}
