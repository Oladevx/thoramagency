import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Thoram Group collects, uses and protects the information you share through this website and our project enquiry form.",
  alternates: { canonical: "/privacy" },
};

const lastUpdated = "7 July 2026";

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-line bg-brand-soft">
        <Container className="pb-10 pt-8 sm:pb-14 lg:pb-16 lg:pt-12">
          <div className="max-w-3xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="type-h1 mt-4 text-content">Privacy Policy</h1>
            <p className="mt-4 text-sm text-content-muted">
              Last updated: {lastUpdated}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="section-y-tight">
          <div className="mx-auto max-w-3xl space-y-10 text-[0.9375rem] leading-relaxed text-content-secondary [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-[-0.015em] [&_h2]:text-content [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-content">
            <div>
              <h2>1. Who we are</h2>
              <p className="mt-3">
                Thoram Group (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a product
                engineering and technology studio based in Lagos, Nigeria,
                working globally. This policy explains what happens to
                information you share through this website. For any privacy
                request or question, email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-content underline underline-offset-2 hover:text-brand"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>

            <div>
              <h2>2. Information you give us</h2>
              <p className="mt-3">
                When you send the project enquiry form, we collect the details
                you enter: your name, work email address, optional phone or
                WhatsApp number, optional organisation name, the type of
                project, optional budget range and timeline, and your project
                brief. Please do not include confidential information,
                passwords or payment details in the brief.
              </p>
            </div>

            <div>
              <h2>3. How the enquiry form works</h2>
              <p className="mt-3">
                This website is a static site. When you submit the form, your
                enquiry is sent through our configured CRM backend (hosted on
                Supabase) so our team can review it. A copy is also kept in
                your browser&rsquo;s local storage so your answers are not lost
                if a submission fails. If automatic delivery cannot be
                confirmed, the page will tell you and offer WhatsApp and email
                options so you can send the brief directly.
              </p>
            </div>

            <div>
              <h2>4. How we use your information</h2>
              <p className="mt-3">
                We use enquiry details only to respond to you, understand your
                requirements, prepare a proposal and keep appropriate records of
                our communications. We do not sell, rent or trade your personal
                information.
              </p>
            </div>

            <div>
              <h2>5. Third-party services</h2>
              <p className="mt-3">
                If you choose to contact us through WhatsApp or email, your
                message is handled by those providers under their own terms and
                privacy policies. Our website infrastructure relies on service
                providers for hosting, database services and portal
                authentication; they process data on our behalf or as
                independent controllers for the limited purpose of providing
                those services. We do not load advertising or analytics
                trackers on this website.
              </p>
            </div>

            <div>
              <h2>6. Cookies and browser storage</h2>
              <p className="mt-3">
                We do not use advertising cookies. The enquiry form uses your
                browser&rsquo;s local storage to keep a local copy of submitted
                enquiries and support the CRM tools built into the site. If you
                sign in to a client portal, authentication is handled by
                Firebase. You can clear this browser storage at any time
                through your browser settings.
              </p>
            </div>

            <div>
              <h2>7. Retention and security</h2>
              <p className="mt-3">
                We keep enquiry records only for as long as needed to respond,
                deliver services and meet legal or accounting obligations. We
                use reasonable technical and organisational measures to protect
                information, but no method of transmission over the internet is
                completely secure.
              </p>
            </div>

            <div>
              <h2>8. Your choices and rights</h2>
              <p className="mt-3">
                You can ask us to access, correct or delete the personal
                information you have shared with us, or ask us to stop
                contacting you. Email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-content underline underline-offset-2 hover:text-brand"
                >
                  {siteConfig.email}
                </a>{" "}
                and we will respond within a reasonable time. Depending on
                where you live, you may also have rights under applicable data
                protection law, including the Nigeria Data Protection Act 2023.
              </p>
            </div>

            <div>
              <h2>9. Changes to this policy</h2>
              <p className="mt-3">
                We may update this policy from time to time. The latest version
                will always be published on this page with a revised date. See
                also our{" "}
                <Link
                  href="/terms"
                  className="font-medium text-content underline underline-offset-2 hover:text-brand"
                >
                  Terms of Service
                </Link>
                .
              </p>
            </div>

            <p className="rounded-2xl border border-line bg-surface-secondary p-5 text-sm leading-relaxed text-content-secondary">
              This policy is provided as a plain-language summary of how the
              website currently operates. It should be reviewed by a qualified
              legal adviser before relying on it as a formal legal document.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
