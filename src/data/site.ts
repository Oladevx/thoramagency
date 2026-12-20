/**
 * Single source of truth for company details, navigation, commercial
 * information, shared FAQ answers and reusable page content.
 *
 * All figures and claims in this file originate from the existing Thoram
 * Group website content. Items that still need owner verification are
 * recorded in CONTENT_AUDIT.md.
 */

export const siteConfig = {
  name: "Thoram Group",
  legalName: "Thoram Group",
  url: "https://thoramgroup.com",
  title: "Thoram Group — Product Engineering & Technology Studio",
  description:
    "Thoram Group is a product engineering and technology studio. We design and build business systems, customer platforms, mobile apps and AI automation that help organisations operate more efficiently and scale with confidence.",
  email: "hello@thoramgroup.com",
  whatsappNumber: "2349067914511",
  whatsappDisplay: "+234 906 791 4511",
  location: "Lagos, Nigeria",
  locationLine: "Lagos, Nigeria · Working Globally",
  defaultWhatsAppMessage:
    "Hello Thoram Group, I would like to discuss a software project.",
  /** No verified social profiles were found in the repository. */
  socials: [] as { label: string; href: string }[],
} as const;

export function whatsappHref(message?: string): string {
  const text = encodeURIComponent(message || siteConfig.defaultWhatsAppMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export function mailtoHref(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${siteConfig.email}${query ? `?${query}` : ""}`;
}

/* ── Navigation ─────────────────────────────────────────────── */

export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* ── Commercial packages ────────────────────────────────────── */

export interface EngagementPackage {
  id: string;
  name: string;
  label: string;
  positioning: string;
  idealFor: string;
  timeline: string;
  mainBenefit: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const packages: EngagementPackage[] = [
  {
    id: "turnkey-engine",
    name: "Turnkey Business Engine",
    label: "Fastest launch",
    positioning:
      "Deploy a proven Thoram Group system, branded and configured for your operation.",
    idealFor:
      "Schools, real estate agencies, clinics, hotels and short-let operators",
    timeline: "7–10 days",
    mainBenefit:
      "A tested operating system live under your brand in the shortest supported timeline.",
    deliverables: [
      "Deployment of a tested engine — EduThoramOS, Scale Wealth CRM, CareFlow or DirectStay",
      "Custom branding, logo, domain and SSL configuration",
      "Paystack or Stripe payment gateway with automated bank webhooks",
      "WhatsApp and SMS automated customer or parent alerts",
      "Multi-role staff permissions and executive reporting",
      "Team onboarding walkthrough and live handover",
    ],
    ctaLabel: "Discuss this package",
    ctaHref: "/contact?package=turnkey-engine",
  },
  {
    id: "custom-web",
    name: "Bespoke Web & Portal Build",
    label: "Custom build",
    positioning:
      "Custom web software architected around your exact workflow and customer journey.",
    idealFor:
      "Corporate brands, fintech, B2B services and e-commerce teams",
    timeline: "10–14 days",
    mainBenefit:
      "Software shaped around how your business actually works, with source code handed over to you.",
    deliverables: [
      "Custom Next.js web application built for fast page loads",
      "Bespoke PostgreSQL database schema designed around your operations",
      "Client login, self-service portals and document generation",
      "Integration with your existing CRM and communication tools",
      "Responsive interface design, SEO structure and accessibility checks",
      "Source code, repository and IP ownership handover as set out in your agreement",
    ],
    ctaLabel: "Discuss this package",
    ctaHref: "/contact?package=custom-web",
  },
  {
    id: "mobile-ai",
    name: "Mobile App & AI Automation",
    label: "Mobile + AI",
    positioning:
      "A cross-platform mobile product paired with an always-on AI or automation workflow.",
    idealFor:
      "Ministries, consumer brands, booking businesses and logistics teams",
    timeline: "14–21 days",
    mainBenefit:
      "A polished mobile experience and automated customer handling in one engagement.",
    deliverables: [
      "Flutter iOS and Android application from a single codebase",
      "Offline-first local storage and background media support",
      "Targeted push notifications and device integrations",
      "AI-powered WhatsApp or web assistant grounded in your documentation",
      "App Store and Google Play submission support",
      "Monitoring and post-launch technical support as scoped",
    ],
    ctaLabel: "Discuss this package",
    ctaHref: "/contact?package=mobile-ai",
  },
];

export const packageTermsNote =
  "Delivery windows are indicative estimates. Final scope, milestones, timelines and fees are confirmed in your written proposal before work begins.";

/* ── Impact statistics ──────────────────────────────────────── */

export interface ImpactStat {
  value: string;
  label: string;
  description: string;
  href?: string;
  linkLabel?: string;
}

/**
 * Existing Thoram Group marketing claims (not independently audited).
 * See CONTENT_AUDIT.md for verification notes before publishing new claims.
 */
export const impactStats: ImpactStat[] = [
  {
    value: "100%",
    label: "Client ownership",
    description:
      "Source code and project IP are handed over on completion, as set out in your agreement.",
  },
  {
    value: "15,000+",
    label: "Study sessions logged",
    description:
      "Reading, study and devotional sessions recorded on the Manna Bible platform.",
    href: "/case-studies/manna-bible",
    linkLabel: "Manna Bible case study",
  },
  {
    value: "3.8x",
    label: "Inquiry conversion lift",
    description:
      "Increase in qualified buyer inquiry conversion within 60 days for Nissie Ideal Shelters.",
    href: "/case-studies/nissie-shelters",
    linkLabel: "Nissie Shelters case study",
  },
  {
    value: "48 hrs",
    label: "Proposal turnaround",
    description:
      "Target time to receive a scoped written proposal following initial discovery.",
  },
  {
    value: "12,000+",
    label: "Student records managed",
    description:
      "Academic and billing records managed across schools on EduThoramOS.",
    href: "/case-studies/eduthoram-portal",
    linkLabel: "EduThoramOS case study",
  },
  {
    value: "30 sec",
    label: "Report card computation",
    description:
      "Time to compute report cards per class, down from around two weeks of manual work.",
    href: "/case-studies/eduthoram-portal",
    linkLabel: "EduThoramOS case study",
  },
];

export const statsNote =
  "Figures reflect Thoram Group project reporting and existing published materials. Ask us for the detail behind any number.";

/* ── Process ────────────────────────────────────────────────── */

export interface ProcessStage {
  number: string;
  title: string;
  whatHappens: string;
  youReceive: string;
  reducesUncertainty: string;
}

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    whatHappens:
      "We map the business problem, users, constraints and commercial goals, then outline the system architecture and a milestone-based roadmap before code is written.",
    youReceive:
      "A written scope, architecture outline, delivery milestones and a clear proposal.",
    reducesUncertainty:
      "You know what will be built, what it will cost and which outcome it serves before committing to the build.",
  },
  {
    number: "02",
    title: "Design",
    whatHappens:
      "We turn the agreed scope into clear interface flows and prototypes, validating the critical journeys and edge cases before engineering begins.",
    youReceive:
      "User flows, interface designs and a prioritised build plan ready for development.",
    reducesUncertainty:
      "You see and approve the experience before it is engineered.",
  },
  {
    number: "03",
    title: "Engineer",
    whatHappens:
      "Full-stack engineers build in short, visible cycles. You test working software in a private staging environment and review progress in regular demos.",
    youReceive:
      "Working releases in staging, regular progress demos and a visible list of open items.",
    reducesUncertainty:
      "Progress is observable, feedback arrives early and scope stays controlled.",
  },
  {
    number: "04",
    title: "Launch and support",
    whatHappens:
      "We harden the system, verify payments and integrations, hand over repositories and credentials, then support the launch window and agree ongoing maintenance.",
    youReceive:
      "Production deployment, handover documentation, source-code access and a defined support plan.",
    reducesUncertainty:
      "Your team owns the system and knows exactly where to get help.",
  },
];

/* ── Differentiators ────────────────────────────────────────── */

export interface Differentiator {
  number: string;
  title: string;
  description: string;
}

export const differentiators: Differentiator[] = [
  {
    number: "01",
    title: "You own what we build.",
    description:
      "Repositories, database schemas and project IP are handed over on completion, as set out in your agreement. Third-party services and open-source components remain subject to their own terms.",
  },
  {
    number: "02",
    title: "Written scope, clear milestones.",
    description:
      "You approve the scope, deliverables and commercial milestones before engineering starts. Changes are discussed and agreed rather than absorbed silently.",
  },
  {
    number: "03",
    title: "The right starting point, not a forced template.",
    description:
      "Sometimes a proven turnkey system is the sensible choice. Sometimes you need custom software. We recommend the option that fits your workflow and budget.",
  },
  {
    number: "04",
    title: "Business-first engineering.",
    description:
      "Every technical decision is tied to an operational or commercial outcome — fewer manual steps, faster service, clearer reporting or new revenue.",
  },
  {
    number: "05",
    title: "Direct communication.",
    description:
      "You work directly with the people designing and building your system, so questions are answered by the team doing the work.",
  },
  {
    number: "06",
    title: "Support planned from day one.",
    description:
      "Handover, monitoring and post-launch support are agreed before launch, so your team is not left maintaining critical software alone.",
  },
];

/* ── Shared FAQs ────────────────────────────────────────────── */

export interface FaqItem {
  question: string;
  answer: string;
}

export const generalFaqs: FaqItem[] = [
  {
    question: "What types of software do you build?",
    answer:
      "We design and build business systems, customer platforms and SaaS portals, mobile apps, AI and automation workflows, and the payment or integration layers that connect them.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on scope. Our published engagement estimates are 7–10 days for a Turnkey Business Engine, 10–14 days for a Bespoke Web & Portal Build and 14–21 days for Mobile App & AI Automation. Every timeline is confirmed in your written proposal and starts once scope and inputs are agreed.",
  },
  {
    question: "How much does custom software cost?",
    answer:
      "There is no single price list because scope varies. We ask for your target budget range on the enquiry form and provide a scoped written proposal, typically within 48 hours of discovery. Fees and milestones are agreed before work begins.",
  },
  {
    question: "What is the difference between a turnkey product and a custom build?",
    answer:
      "A turnkey product deploys and configures an existing Thoram Group system such as EduThoramOS, Scale Wealth CRM, CareFlow or DirectStay. A custom build starts from your workflow and is architected from the ground up. We recommend whichever is the better commercial fit.",
  },
  {
    question: "Who owns the source code and intellectual property?",
    answer:
      "For custom builds, source code, database schemas and project IP are handed over on completion as set out in your agreement. Third-party software, open-source components and external services remain governed by their own licences and terms.",
  },
  {
    question: "Can you integrate with our existing tools?",
    answer:
      "Yes, where those tools expose suitable APIs or webhooks. Our project work has included Paystack, WhatsApp Cloud API, Google Places API, Firebase and PostgreSQL-backed systems. Any integration is confirmed during discovery.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. Post-launch support and monitoring can be included in your scope. The exact coverage, response expectations and duration are agreed in your proposal.",
  },
  {
    question: "Can you improve or rebuild an existing product?",
    answer:
      "Yes. We can review an existing codebase and product experience, identify performance, usability and security issues, and propose a phased plan to improve or rebuild it without unnecessary disruption.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send the project enquiry form on our contact page or message us on WhatsApp. We will review your goals and reply with next steps, usually beginning with a short discovery conversation.",
  },
  {
    question: "Can we request a product demonstration?",
    answer:
      "Yes. EduThoramOS has a live demo you can try immediately, and the D-Wealth CRM platform can be viewed at dgncrm.com. For a guided walkthrough of any product, tell us which one you would like to see and we will arrange it.",
  },
];

/* ── Enquiry form options ───────────────────────────────────── */

export const projectInterests = [
  "Business systems & internal software",
  "Customer platforms & SaaS",
  "Mobile app",
  "AI & automation",
  "Product strategy & architecture",
  "Not sure yet",
];

export const budgetRanges = [
  "Under ₦3M (under $2k)",
  "₦3M – ₦10M ($2k – $6k)",
  "₦10M – ₦30M ($6k – $20k)",
  "₦30M+ ($20k+)",
  "Not sure yet",
];

export const timelineOptions = [
  "As soon as possible (under 2 weeks)",
  "1–2 months",
  "3–6 months",
  "Flexible / still planning",
];

/** Default social sharing card (1200x630 PNG) used when a page has no specific image. */
export const defaultOgImage = {
  url: "/brand/og-card.png",
  width: 1200,
  height: 630,
  alt: "Thoram Group — Software that moves your business forward.",
};

export const defaultOgImagePath = "/brand/og-card.png";
