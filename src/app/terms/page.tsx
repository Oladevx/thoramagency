import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that apply when you use the Thoram Group website and how client engagements, proposals, ownership and results are handled.",
  alternates: { canonical: "/terms" },
};

const lastUpdated = "7 July 2026";

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-line bg-brand-soft">
        <Container className="pb-10 pt-8 sm:pb-14 lg:pb-16 lg:pt-12">
          <div className="max-w-3xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="type-h1 mt-4 text-content">Terms of Service</h1>
            <p className="mt-4 text-sm text-content-muted">
              Last updated: {lastUpdated}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="section-y-tight">
          <div className="mx-auto max-w-3xl space-y-10 text-[0.9375rem] leading-relaxed text-content-secondary [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-[-0.015em] [&_h2]:text-content">
            <div>
              <h2>1. About these terms</h2>
              <p className="mt-3">
                These terms apply to your use of this website. Information on
                the site describes the services and products of Thoram Group
                (&ldquo;we&rdquo;, &ldquo;us&rdquo;) and is provided for general
                information. Client engagements are governed by a written
                proposal and agreement. If anything on this website conflicts
                with a signed agreement, the signed agreement prevails.
              </p>
            </div>

            <div>
              <h2>2. Proposals and engagements</h2>
              <p className="mt-3">
                Scope, deliverables, milestones, timelines, fees and payment
                terms are confirmed in writing before work begins. Delivery
                windows shown on this website — including package estimates and
                the target time to receive a proposal — are indicative and
                depend on agreed scope, feedback and the availability of
                information and third-party services. Changes to agreed scope
                are discussed and confirmed in writing before they take effect.
              </p>
            </div>

            <div>
              <h2>3. Fees and third-party costs</h2>
              <p className="mt-3">
                This website does not publish fixed prices for custom work
                because every scope differs. Fees are set out in your proposal.
                Unless your proposal states otherwise, third-party costs such
                as hosting, domains, app store fees, messaging charges and
                software licences are separate.
              </p>
            </div>

            <div>
              <h2>4. Ownership and licences</h2>
              <p className="mt-3">
                For custom builds, source code, database schemas and project
                intellectual property are handed over on completion as set out
                in your agreement. Third-party services, licences and
                open-source components remain subject to their own terms.
                Turnkey platforms and other Thoram Group products are provided
                under the licence or terms agreed for that deployment.
              </p>
            </div>

            <div>
              <h2>5. Results and case studies</h2>
              <p className="mt-3">
                Case studies, metrics and testimonials describe outcomes
                reported for specific client projects. They are not a promise
                or guarantee of future results. Business outcomes depend on
                many factors outside our control, including market conditions,
                operations and how software is used.
              </p>
            </div>

            <div>
              <h2>6. Use of this website</h2>
              <p className="mt-3">
                You may use this website for lawful, informational purposes.
                You must not attempt to disrupt the site, gain unauthorised
                access to restricted areas, or use the enquiry form to send
                unlawful, misleading or malicious content. We may remove
                content or restrict access where reasonably necessary.
              </p>
            </div>

            <div>
              <h2>7. Third-party links</h2>
              <p className="mt-3">
                Where this website links to third-party websites, demos or
                services, those are provided for convenience and are governed
                by their own terms and privacy policies. We are not responsible
                for third-party content.
              </p>
            </div>

            <div>
              <h2>8. Liability</h2>
              <p className="mt-3">
                This website and its content are provided on an &ldquo;as
                is&rdquo; basis. To the extent permitted by law, we exclude
                liability for loss arising from reliance on general information
                on this website. Nothing in these terms limits liability that
                cannot lawfully be limited, and liability for a client
                engagement is governed by the relevant agreement.
              </p>
            </div>

            <div>
              <h2>9. Contact</h2>
              <p className="mt-3">
                Questions about these terms can be sent to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-content underline underline-offset-2 hover:text-brand"
                >
                  {siteConfig.email}
                </a>
                . See also our{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-content underline underline-offset-2 hover:text-brand"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <p className="rounded-2xl border border-line bg-surface-secondary p-5 text-sm leading-relaxed text-content-secondary">
              These terms are a plain-language summary for the website. They
              should be reviewed by a qualified legal adviser before being
              relied on as a formal legal document.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
