export type CaseStudyCategory = "education" | "real-estate" | "web" | "mobile";

export interface CaseStudyImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudy {
  id: string;
  /** URL-safe slug used by /case-studies/[slug] */
  slug: string;
  /** Short product or project name used in cards and metadata */
  shortTitle: string;
  title: string;
  client: string;
  industry: string;
  categories: CaseStudyCategory[];
  primaryCategory: CaseStudyCategory;
  summary: string;
  challenge: string;
  /** Not present in existing approved content — intentionally left empty. */
  constraints?: string[];
  solution: string;
  /** Key capabilities and architecture highlights from the existing case study. */
  capabilities: string[];
  impact: string[];
  tech: string[];
  image?: CaseStudyImage;
  gallery?: CaseStudyImage[];
  liveUrl?: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  /** Canonical service used to pre-select the enquiry form. */
  serviceId: string;
  featured?: boolean;
  seoDescription?: string;
}

export const caseStudyCategories: {
  id: "all" | CaseStudyCategory;
  label: string;
}[] = [
  { id: "all", label: "All work" },
  { id: "education", label: "Education" },
  { id: "real-estate", label: "Real estate" },
  { id: "web", label: "Web platforms" },
  { id: "mobile", label: "Mobile apps" },
];

export const categoryLabel = (
  id: CaseStudyCategory | "all"
): string =>
  caseStudyCategories.find((category) => category.id === id)?.label ?? "All work";

export const caseStudiesData: CaseStudy[] = [
  {
    id: "eduthoram-portal",
    slug: "eduthoram-portal",
    shortTitle: "EduThoramOS",
    title: "EduThoramOS — Multi-Branch School Management & Student Portal",
    client: "EduThoram Schools Network",
    industry: "School management & institutional software",
    categories: ["education", "web"],
    primaryCategory: "education",
    featured: true,
    serviceId: "business-systems",
    image: {
      src: "/products/eduthoram-website.png",
      alt: "EduThoramOS public website hero — Your entire school, in one place.",
      width: 1440,
      height: 674,
    },
    liveUrl: "https://eduthoramos.web.app",
    gallery: [
      {
        src: "/products/eduthoram-website.png",
        alt: "EduThoramOS public website hero — Your entire school, in one place.",
        width: 1440,
        height: 674,
      },
      {
        src: "/case-studies/eduthoram-dashboard.png",
        alt: "EduThoramOS school operations dashboard",
        width: 1024,
        height: 454,
      },
      {
        src: "/case-studies/eduthoram-guide.png",
        alt: "EduThoramOS guide screen",
        width: 1024,
        height: 454,
      },
      {
        src: "/case-studies/eduthoram-timetable.png",
        alt: "EduThoramOS timetable screen",
        width: 1024,
        height: 454,
      },
      {
        src: "/case-studies/eduthoram-transport.png",
        alt: "EduThoramOS transport screen",
        width: 1024,
        height: 454,
      },
    ],
    summary:
      "A multi-campus school management portal automating tuition fee collection, academic grading, parent notifications, timetable scheduling and fleet logistics.",
    seoDescription:
      "How Thoram Group engineered EduThoramOS, a multi-campus school management portal automating tuition collection, report cards, timetables and parent alerts.",
    challenge:
      "Managing manual tuition fee receipts, termly report card calculations, timetable conflicts and student attendance records across multiple campuses caused administrative bottlenecks, billing discrepancies and slow communication with parents.",
    solution:
      "We engineered an institutional school management portal, EduThoramOS, with automated Paystack fee collection, instant digital receipt generation, automated continuous assessment (CA) grade calculations, interactive timetable scheduling, and WhatsApp result delivery to parents with tamper-proof QR verification.",
    capabilities: [
      "Multi-tenant role-based portal for super admins, principals, teachers, accountants, parents and students",
      "Paystack recurring tuition instalment payments with automated bank webhooks",
      "Algorithmic continuous assessment (CA) grade computation and dynamic PDF report card generation",
      "Interactive timetable scheduling and school fleet transportation tracking",
      "WhatsApp Cloud API and SMS parent notification gateway with QR result verification",
    ],
    impact: [
      "Elimination of tuition receipt falsification with instant automated bank reconciliation",
      "Termly report card computation reduced from two weeks to under 30 seconds per class",
      "Over 12,000+ student academic records and billing accounts managed",
      "Instant automated parent notifications for fee receipts and attendance alerts via WhatsApp and SMS",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Paystack API",
      "Tailwind CSS",
      "Docker",
    ],
    testimonial: {
      quote:
        "EduThoramOS transformed our school operations. What used to take our teachers two weeks of spreadsheet stress during end-of-term exams is now computed in seconds, and our fee collections are fully automated.",
      author: "Director of Academic Operations",
      role: "EduThoram Schools Network",
    },
  },
  {
    id: "scalewealth-crm",
    slug: "scalewealth-crm",
    shortTitle: "Scale Wealth",
    title: "ScaleWealth Estate — Brokerage CRM & Automated Lead Engine",
    client: "Scale Wealth Estate",
    industry: "Proptech & brokerage infrastructure",
    categories: ["real-estate", "web"],
    primaryCategory: "real-estate",
    serviceId: "business-systems",
    image: {
      src: "/case-studies/scalewealth-dashboard.png",
      alt: "Scale Wealth brokerage dashboard",
      width: 1024,
      height: 469,
    },
    gallery: [
      {
        src: "/case-studies/scalewealth-dashboard.png",
        alt: "Scale Wealth brokerage dashboard",
        width: 1024,
        height: 469,
      },
      {
        src: "/case-studies/scalewealth-sourcing.png",
        alt: "Scale Wealth lead sourcing screen",
        width: 1024,
        height: 464,
      },
    ],
    summary:
      "An all-in-one real estate agency platform featuring automated Google Places lead sourcing, multi-stage transaction pipelines, revenue goal tracking and inspection dispatching.",
    seoDescription:
      "How Thoram Group built ScaleWealth Estate: a real estate brokerage CRM with automated lead sourcing, deal pipelines, inspection dispatch and revenue tracking.",
    challenge:
      "Real estate brokerages were struggling with scattered property inventory, untracked agent inspections, manual prospect prospecting and fragmented sales performance data, leading to stalled deal pipelines.",
    solution:
      "We engineered ScaleWealth Estate — an agency operations platform with automated Google Places lead extraction, multi-stage deal pipelines, property portfolio management and real-time revenue goal tracking.",
    capabilities: [
      "Next.js agency admin portal with operational performance dashboards",
      "Automated Google Places API lead discovery and enrichment pipelines",
      "Relational PostgreSQL database tracking properties, transactions and partner commissions",
      "Inspection calendar and lead-to-agent round-robin task assignment",
    ],
    impact: [
      "Over ₦800M+ in real estate deal pipelines and sales revenue goals actively tracked",
      "Automated Google Places API lead discovery replacing hours of manual prospecting",
      "Full lifecycle deal management: Contacted → Inspection Booked → Negotiation → Closed",
      "Centralised inspection calendar and automated agent task dispatching",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Google Places API",
      "PostgreSQL",
      "Node.js",
      "Tailwind CSS",
      "Docker",
    ],
    testimonial: {
      quote:
        "ScaleWealth Estate gave our sales agents and partners immense leverage. The automated lead discovery and deal pipeline tracking transformed our monthly close rate.",
      author: "Managing Director",
      role: "Scale Wealth Estate",
    },
  },
  {
    id: "dwealth-crm",
    slug: "dwealth-crm",
    shortTitle: "D-Wealth CRM",
    title: "D-Wealth CRM — Admissions Pipeline & Counselor Command Engine",
    client: "D-Wealth Global / DGNCrm",
    industry: "Education consultancy & admissions CRM",
    categories: ["education", "web"],
    primaryCategory: "education",
    serviceId: "business-systems",
    image: {
      src: "/case-studies/dwealth-dashboard.png",
      alt: "D-Wealth CRM admissions dashboard",
      width: 1024,
      height: 444,
    },
    liveUrl: "https://dgncrm.com",
    gallery: [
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
    summary:
      "An enterprise international student recruitment and admissions CRM with multi-stage applicant tracking, counselor pipeline logs, live team performance analytics, document vaults and bottleneck detection.",
    seoDescription:
      "How Thoram Group engineered D-Wealth CRM, an admissions and counselor pipeline platform for international student recruitment at D-Wealth Global.",
    challenge:
      "Tracking hundreds of international university applications and admissions counselor outreach across decentralised spreadsheets led to missed student visa deadlines, untracked counselor workloads and no executive visibility into pipeline bottlenecks.",
    solution:
      "We engineered D-Wealth CRM (dgncrm.com) — a full-suite agency operations platform featuring multi-stage applicant tracking, automated hot-lead priority queues, team performance logs and real-time conversion analytics.",
    capabilities: [
      "Counselor command dashboard with real-time state management",
      "PostgreSQL relational admissions pipeline database with multi-stage indexation",
      "Automated lead prioritisation with hot-lead scoring",
      "Team performance tracking with counselor outreach logs and bottleneck detection",
    ],
    impact: [
      "Over 500+ active student visa and university application pipelines tracked simultaneously",
      "Real-time counselor outreach logs and automated team bottleneck alerts",
      "Centralised student document repository replacing email attachments",
      "Fast database search across applicants, parent contacts and global institutions",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Node.js",
      "Cloudflare",
    ],
    testimonial: {
      quote:
        "D-Wealth CRM gave our agency complete operational clarity. We track every student application and counselor action in real time with zero dropped leads.",
      author: "Managing Director",
      role: "D-Wealth Global",
    },
  },
  {
    id: "manna-bible",
    slug: "manna-bible",
    shortTitle: "Manna Bible",
    title: "Manna Bible — Scripture Study, Audio & Community Platform",
    client: "Manna Bible Project",
    industry: "Mobile engineering & spiritual technology",
    categories: ["mobile"],
    primaryCategory: "mobile",
    serviceId: "mobile-products",
    image: {
      src: "/case-studies/manna-home.png",
      alt: "Manna Bible home screen",
      width: 1024,
      height: 466,
    },
    gallery: [
      {
        src: "/case-studies/manna-home.png",
        alt: "Manna Bible home screen",
        width: 1024,
        height: 466,
      },
      {
        src: "/case-studies/manna-reader.png",
        alt: "Manna Bible scripture reader screen",
        width: 1024,
        height: 467,
      },
      {
        src: "/case-studies/manna-community.png",
        alt: "Manna Bible community feed screen",
        width: 1024,
        height: 466,
      },
      {
        src: "/case-studies/manna-reflections.png",
        alt: "Manna Bible reflections screen",
        width: 1024,
        height: 466,
      },
    ],
    summary:
      "An offline-first scripture platform featuring daily devotionals, distraction-free reading modes, reflection journaling with sermon linking and active community fellowship feeds.",
    seoDescription:
      "How Thoram Group engineered Manna Bible: an offline-first scripture, devotional, reflection journaling and community platform with fast on-device reading.",
    challenge:
      "Creating an engaging digital scripture experience that combines offline-first reading performance with live social fellowship feeds, sermon-note journaling and daily streak tracking across mobile and web platforms.",
    solution:
      "We engineered Manna Bible with a refined dark-gold aesthetic, instant chapter loading, full-text scripture search, rich-media reflection journals with YouTube and audio attachments, and an interactive community hub.",
    capabilities: [
      "Cross-platform client architecture with a dark-gold theme and smooth transitions",
      "Local-first SQLite caching for offline Bible reading across translations",
      "Real-time community social feed with media attachments and comment threads",
      "Cloud-synchronised reflection notes and a reading streak engine",
    ],
    impact: [
      "15,000+ active reading, study and daily devotional sessions logged",
      "Sub-100ms on-device chapter rendering with instant verse lookups",
      "Rich reflection journaling with sermon audio and YouTube video integration",
      "Engaged community feed with testimony posts, prayer groups and reading challenges",
    ],
    tech: ["Flutter", "Dart", "TypeScript", "Firebase", "SQLite", "Node.js"],
    testimonial: {
      quote:
        "Thoram Group brought our vision for Manna Bible to life with unmatched polish. The speed of the reader, the community feeds and the reflection features make it a joy to use every day.",
      author: "Founder & Lead",
      role: "Manna Bible Project",
    },
  },
  {
    id: "nissie-shelters",
    slug: "nissie-shelters",
    shortTitle: "Nissie Shelters",
    title:
      "Nissie Shelters — High-Conversion Real Estate Portal & Lead CRM",
    client: "Nissie Ideal Shelters",
    industry: "Real estate & lead infrastructure",
    categories: ["real-estate", "web"],
    primaryCategory: "real-estate",
    serviceId: "customer-platforms",
    summary:
      "A luxury real estate marketing platform that automates property buyer inquiries, routes leads to sales agents via WhatsApp and synchronises directly into centralised CRM pipelines.",
    seoDescription:
      "How Thoram Group built Nissie Ideal Shelters' property portal and lead routing system, automating WhatsApp lead handoff and CRM synchronisation.",
    challenge:
      "High-value property buyer inquiries from ads and social campaigns were getting lost in spreadsheets and unassigned WhatsApp chats, causing 24–48 hour response delays and lost property sales.",
    solution:
      "We engineered a modern property catalogue web application with fast page loads, automated lead routing to sales agents via WhatsApp Cloud API and real-time lead status synchronisation.",
    capabilities: [
      "Next.js server-rendered property catalogue with responsive image delivery",
      "WhatsApp Business Cloud API automated lead distribution webhooks",
      "Custom lead intake pipeline with round-robin agent assignment logic",
      "Real-time analytics tracking property engagement, downloads and inquiry sources",
    ],
    impact: [
      "3.8x increase in qualified buyer inquiry conversion rate within 60 days of launch",
      "Lead-to-agent response time reduced from 24 hours to under 2 seconds automatically",
      "Zero lost property inquiries across active residential estate marketing campaigns",
      "99+ Google Lighthouse mobile performance score across estate pages",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "WhatsApp Cloud API",
      "Vercel Edge Network",
      "PostgreSQL",
    ],
    testimonial: {
      quote:
        "Before Thoram Group rebuilt our platform, leads were slipping through the cracks. Now, every buyer inquiry is instantly delivered to our sales reps' WhatsApp with full property context.",
      author: "Head of Marketing",
      role: "Nissie Ideal Shelters",
    },
  },
];

export const caseStudyBySlug = Object.fromEntries(
  caseStudiesData.map((study) => [study.slug, study])
) as Record<string, CaseStudy>;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudyBySlug[slug];
}

export function getRelatedCaseStudies(
  slug: string,
  limit = 3
): CaseStudy[] {
  const current = getCaseStudy(slug);
  if (!current) return caseStudiesData.slice(0, limit);

  const scored = caseStudiesData
    .filter((study) => study.slug !== slug)
    .map((study) => ({
      study,
      score:
        study.categories.filter((category) =>
          current.categories.includes(category)
        ).length + (study.primaryCategory === current.primaryCategory ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.study);
}

export function getCaseStudiesForService(serviceId: string): CaseStudy[] {
  return caseStudiesData.filter((study) => study.serviceId === serviceId);
}

export function getCaseStudiesForServiceSlugs(
  slugs: string[]
): CaseStudy[] {
  return slugs
    .map((slug) => getCaseStudy(slug))
    .filter((study): study is CaseStudy => Boolean(study));
}
