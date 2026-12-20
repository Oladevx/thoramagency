import type { Metadata } from "next";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProjectEnquiryForm } from "@/components/contact/ProjectEnquiryForm";
import { defaultOgImage } from "@/data/site";

export const metadata: Metadata = {
  title: "Start a Project — Contact Thoram Group",
  description:
    "Tell us what you want to build, fix or automate. Send a project brief, chat on WhatsApp or email hello@thoramgroup.com. Based in Lagos, Nigeria, working globally.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Start a Project — Thoram Group",
    description:
      "Share your project brief and receive a clear next step and a scoped written proposal. Lagos, Nigeria · Working Globally.",
    url: "/contact",
    images: [defaultOgImage],
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-brand-soft">
        <Container className="pb-10 pt-8 sm:pb-14 lg:pb-16 lg:pt-12">
          <div className="max-w-3xl">
            <Eyebrow>Start a project</Eyebrow>
            <h1 className="type-h1 mt-4 text-content">
              Tell us where the business is stuck.
            </h1>
            <p className="type-lead mt-5">
              Share the workflow, customer journey or system that needs to
              change. We will tell you what it involves, what it should cost
              and whether we are the right team to build it.
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-content-secondary">
              {[
                "Scoped written proposal",
                "Milestones agreed before work begins",
                "No obligation",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Form and contact details */}
      <section className="bg-surface-secondary" aria-label="Project enquiry">
        <Container className="section-y">
          <Suspense
            fallback={
              <p className="rounded-2xl border border-line bg-white p-8 text-sm text-content-muted">
                Loading the enquiry form…
              </p>
            }
          >
            <ProjectEnquiryForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
