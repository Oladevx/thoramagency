import type { ProductImage } from "./products";
import { productById } from "./products";

export interface ShowcaseMetric {
  value: string;
  label: string;
}

export interface ShowcaseItem {
  id: string;
  name: string;
  category: string;
  kindLabel: string;
  positioning: string;
  problem: string;
  outcome: string;
  benefits: string[];
  metrics: ShowcaseMetric[];
  images: ProductImage[];
  visual: "screenshots" | "lead-routing";
  demoUrl?: string;
  productUrl?: string;
  /** Omitted for live products that do not yet have a published case study. */
  caseStudyUrl?: string;
  caseStudyLabel?: string;
}

const eduthoram = productById["eduthoram-os"];
const manna = productById["manna-mobile"];
const scalewealth = productById["proptech-crm"];
const vibe = productById["vibe-coding-codex"];

if (!eduthoram || !manna || !scalewealth || !vibe) {
  throw new Error("Core product data is missing from src/data/products.ts");
}

/**
 * Live products and client platforms for the homepage hero, client strip
 * and product showcase. Four entries are derived directly from the product
 * catalogue; the other two are existing client platforms documented in the
 * case studies.
 */
export const showcaseItems: ShowcaseItem[] = [
  {
    id: "eduthoram-os",
    name: eduthoram.name,
    category: "School management platform",
    kindLabel: "Live product",
    positioning: eduthoram.tagline,
    problem:
      "Schools were juggling manual receipt books, spreadsheets and paper result sheets across multiple campuses.",
    outcome:
      "Fee collection, report cards, timetables and parent updates now run through one secure portal — with report cards computed in seconds instead of weeks.",
    benefits: eduthoram.benefits.slice(0, 5),
    metrics: [
      { value: "30 sec", label: "Report card computation per class" },
      { value: "12,000+", label: "Student records managed" },
    ],
    images: eduthoram.images,
    visual: "screenshots",
    demoUrl: eduthoram.demoUrl,
    productUrl: `/products/${eduthoram.id}`,
    caseStudyUrl: `/case-studies/${eduthoram.caseStudySlug}`,
    caseStudyLabel: "EduThoramOS case study",
  },
  {
    id: "manna-bible",
    name: manna.name,
    category: "Faith & community mobile app",
    kindLabel: "Live product",
    positioning: manna.tagline,
    problem:
      "Members needed a fast, focused scripture experience that still worked offline and brought devotionals, notes and community together.",
    outcome:
      "Daily devotionals, offline reading, reflection journaling and community fellowship now live in one polished mobile experience.",
    benefits: manna.benefits.slice(0, 5),
    metrics: [
      { value: "15,000+", label: "Reading and study sessions logged" },
      { value: "<100ms", label: "On-device chapter rendering" },
    ],
    images: manna.images,
    visual: "screenshots",
    productUrl: `/products/${manna.id}`,
    caseStudyUrl: `/case-studies/${manna.caseStudySlug}`,
    caseStudyLabel: "Manna Bible case study",
  },
  {
    id: "proptech-crm",
    name: scalewealth.name,
    category: "Real estate & brokerage CRM",
    kindLabel: "Live product",
    positioning: scalewealth.tagline,
    problem:
      "Brokerages were losing momentum to scattered property lists, untracked inspections and manual prospect research.",
    outcome:
      "Property inventory, automated lead sourcing, inspection dispatch and revenue tracking now sit in one brokerage command centre.",
    benefits: scalewealth.benefits.slice(0, 5),
    metrics: [
      { value: "₦800M+", label: "Deal pipelines and revenue goals tracked" },
      { value: "Multi-stage", label: "Every deal from inquiry to closing" },
    ],
    images: scalewealth.images,
    visual: "screenshots",
    productUrl: `/products/${scalewealth.id}`,
    caseStudyUrl: `/case-studies/${scalewealth.caseStudySlug}`,
    caseStudyLabel: "Scale Wealth case study",
  },
  {
    id: "nissie-shelters",
    name: "Nissie Shelters",
    category: "Real estate portal & lead CRM",
    kindLabel: "Client platform",
    positioning:
      "A luxury property portal that routes buyer inquiries to sales agents on WhatsApp.",
    problem:
      "High-value property inquiries from ads and social campaigns were getting lost in spreadsheets and unassigned WhatsApp chats.",
    outcome:
      "A fast property catalogue now captures every inquiry, routes it to an agent automatically and synchronises lead status back to a central CRM.",
    benefits: [
      "Fast, responsive property catalogue",
      "Automated WhatsApp lead routing to sales agents",
      "Round-robin agent assignment",
      "Real-time lead status synchronisation",
      "Campaign source and inquiry analytics",
    ],
    metrics: [
      {
        value: "3.8x",
        label: "Qualified buyer inquiry conversion within 60 days",
      },
      { value: "<2 sec", label: "Lead-to-agent response time" },
    ],
    images: [],
    visual: "lead-routing",
    caseStudyUrl: "/case-studies/nissie-shelters",
    caseStudyLabel: "Nissie Shelters case study",
  },
  {
    id: "dwealth-crm",
    name: "D-Wealth CRM",
    category: "Admissions CRM & counselor pipeline",
    kindLabel: "Client platform",
    positioning:
      "An admissions pipeline and counselor command centre for international student recruitment.",
    problem:
      "Decentralised spreadsheets made it hard to track international applications, counselor outreach and student document deadlines.",
    outcome:
      "Applicant pipelines, priority queues, document vaults and counselor activity now sit in one real-time command centre.",
    benefits: [
      "Multi-stage applicant tracking",
      "Priority queues for high-intent leads",
      "Counselor outreach and activity logs",
      "Centralised student document repository",
      "Conversion and bottleneck analytics",
    ],
    metrics: [
      { value: "500+", label: "Application and visa pipelines tracked" },
      { value: "100%", label: "Centralised student document repository" },
    ],
    images: [
      {
        src: "/case-studies/dwealth-dashboard.png",
        alt: "D-Wealth CRM admissions dashboard",
        width: 1024,
        height: 444,
      },
      {
        src: "/case-studies/dwealth-analytics.png",
        alt: "D-Wealth CRM pipeline analytics screen",
        width: 1024,
        height: 460,
      },
    ],
    visual: "screenshots",
    demoUrl: "https://dgncrm.com",
    caseStudyUrl: "/case-studies/dwealth-crm",
    caseStudyLabel: "D-Wealth CRM case study",
  },
  {
    id: "vibe-coding-codex",
    name: vibe.name,
    category: "AI engineering learning platform",
    kindLabel: "Live product",
    positioning: vibe.tagline,
    problem:
      "Most AI coding resources stop at tutorials and toy demos, leaving builders without a structured path from prompt to deployed product.",
    outcome:
      "Graded build missions, a browser workspace, reference codex and a live AI grading engine now take builders from brief to live deployment.",
    benefits: vibe.benefits.slice(0, 5),
    metrics: [
      { value: "14", label: "Graded build missions" },
      { value: "68", label: "Modules across 8 tracks" },
    ],
    images: vibe.images,
    visual: "screenshots",
    demoUrl: vibe.demoUrl,
    productUrl: `/products/${vibe.id}`,
  },
];

/** The five established platforms prioritised in the homepage hero. */
export const heroShowcaseItems = showcaseItems.slice(0, 5);

export const showcaseById = Object.fromEntries(
  showcaseItems.map((item) => [item.id, item])
) as Record<string, ShowcaseItem>;
