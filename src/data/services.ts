import { generalFaqs, type FaqItem } from "./site";

export type ServiceIllustrationType =
  | "business-systems"
  | "customer-platforms"
  | "mobile-products"
  | "automation-ai"
  | "strategy-architecture";

export interface ServiceDeliverable {
  name: string;
  description: string;
}

/**
 * A real screenshot from delivered client work or a live Thoram Group
 * product, used as the service's visual on cards and detail pages.
 */
export interface ServiceImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Context shown in the browser-frame chrome, never an invented URL. */
  label: string;
  /** Factual caption naming the real product or client platform shown. */
  caption: string;
}

export interface Service {
  id: string;
  /** Older service detail URLs that should keep resolving to this service. */
  aliases: string[];
  navLabel: string;
  cardTitle: string;
  cardBenefit: string;
  eyebrow: string;
  /** Business-language section heading used on the services page. */
  title: string;
  /** Internal page headline. */
  pageTitle: string;
  tagline: string;
  summary: string;
  problem: string;
  approach: string;
  benefits: string[];
  deliverables: ServiceDeliverable[];
  tech: string[];
  technicalNotes: string[];
  illustration: ServiceIllustrationType;
  /** Real screenshot for this service; omitted where no genuine image exists. */
  image?: ServiceImage;
  caseStudySlugs: string[];
  enquiryLabel: string;
}

export const servicesData: Service[] = [
  {
    id: "business-systems",
    aliases: [],
    navLabel: "Business systems",
    cardTitle: "Business systems",
    cardBenefit:
      "Replace spreadsheets and disconnected tools with one operational system.",
    eyebrow: "Business systems",
    title: "Run the whole operation from one system.",
    pageTitle: "Business systems built around how you actually operate.",
    tagline:
      "Custom internal software that replaces fragmented spreadsheets and manual processes.",
    summary:
      "We design and build operational systems around the way your organisation works — from multi-branch management portals and role-based staff tools to automated reporting, billing and verification workflows.",
    problem:
      "When records live in spreadsheets, messaging threads and disconnected tools, teams re-enter the same data, managers lack a reliable view of operations and errors go unnoticed until they reach a customer.",
    approach:
      "We map your operational workflow first, then design a single source of truth with the right access for each role. Repetitive calculations, approvals and notifications are automated, and reporting is built in from the start.",
    benefits: [
      "One shared record for staff, managers and finance instead of conflicting spreadsheets",
      "Automated calculations, approvals and alerts that reduce manual administration",
      "Role-based access so every team sees only what it needs",
      "Live operational reporting for faster, better-informed decisions",
    ],
    deliverables: [
      {
        name: "Multi-branch operations portals",
        description:
          "Role-based dashboards and workspaces for management, staff, finance and external partners.",
      },
      {
        name: "Automated record and calculation engines",
        description:
          "Rules for billing, grading, pricing, commissions or other operational calculations that replace spreadsheet formulas.",
      },
      {
        name: "Database consolidation and system integration",
        description:
          "Unifying fragmented records into a secure PostgreSQL backbone and syncing with the tools you already use.",
      },
      {
        name: "Digital documents and verification",
        description:
          "Generated invoices, receipts, reports or certificates with QR verification where forgery is a risk.",
      },
      {
        name: "Management reporting",
        description:
          "Dashboards and exports that give owners and managers a current view of performance.",
      },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "Docker",
    ],
    technicalNotes: [
      "Role-based access control across every module",
      "Webhook-driven automation for payments and status changes",
      "Audit-friendly records for financial and academic operations",
      "Structured database design for reporting and future integrations",
    ],
    illustration: "business-systems",
    image: {
      src: "/case-studies/eduthoram-dashboard.png",
      alt: "EduThoramOS school operations dashboard showing student, teacher, attendance and fee summaries",
      width: 1024,
      height: 454,
      label: "EduThoramOS · operations dashboard",
      caption:
        "Real client work: EduThoramOS school operations dashboard.",
    },
    caseStudySlugs: ["eduthoram-portal", "scalewealth-crm", "dwealth-crm"],
    enquiryLabel: "Business systems & internal software",
  },
  {
    id: "customer-platforms",
    aliases: ["web-engineering", "web-development"],
    navLabel: "Customer platforms",
    cardTitle: "Customer platforms & SaaS",
    cardBenefit:
      "Launch portals, SaaS products and customer journeys built to convert and retain.",
    eyebrow: "Customer platforms & SaaS",
    title: "Give customers a platform they can rely on.",
    pageTitle: "Customer platforms and SaaS products built for growth.",
    tagline:
      "High-performance web platforms, subscription portals and customer experiences engineered to convert and retain.",
    summary:
      "We engineer full-stack web applications, customer portals and subscription products with fast page loads, clear user journeys and dependable payment infrastructure.",
    problem:
      "Slow, fragmented digital experiences make it harder to win customers and more expensive to serve them. Legacy site builders and disconnected tools struggle with performance, SEO and changing business requirements.",
    approach:
      "We combine product design with full-stack engineering: clear information architecture, fast front-end experiences, secure authentication, automated billing and dashboards that give both customers and your team visibility.",
    benefits: [
      "Fast, search-friendly web experiences that turn more visitors into qualified inquiries",
      "Self-service customer portals that reduce routine support requests",
      "Automated billing and payment reconciliation through Paystack and Stripe",
      "A secure, extensible codebase you can build on as the business grows",
    ],
    deliverables: [
      {
        name: "Custom SaaS and subscription architecture",
        description:
          "Customer workspaces, account management, roles and permissions with recurring billing.",
      },
      {
        name: "High-converting websites and landing experiences",
        description:
          "Fast, SEO-ready pages designed to explain the offer clearly and convert qualified traffic.",
      },
      {
        name: "Payment gateway and billing infrastructure",
        description:
          "Paystack and Stripe integrations with webhook reconciliation and automated receipts.",
      },
      {
        name: "Customer and admin dashboards",
        description:
          "Real-time account views, activity feeds and notification centres for users and staff.",
      },
      {
        name: "API and database design",
        description:
          "Clean API contracts and PostgreSQL data models built for reliability and future features.",
      },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Paystack",
      "Stripe",
      "Cloudflare",
    ],
    technicalNotes: [
      "Edge caching and CDN distribution for fast global delivery",
      "Automated Paystack and Stripe subscription webhooks",
      "Search engine foundations: metadata, sitemaps, structured headings and fast rendering",
      "Accessibility checks and responsive layouts across common device sizes",
    ],
    illustration: "customer-platforms",
    image: {
      src: "/products/vibecoding-home.png",
      alt: "Vibe Coding Codex live SaaS homepage with browser workspace preview and build mission calls to action",
      width: 1440,
      height: 718,
      label: "Vibe Coding Codex · live SaaS platform",
      caption:
        "Live product: Vibe Coding Codex SaaS platform homepage.",
    },
    caseStudySlugs: ["nissie-shelters", "dwealth-crm", "scalewealth-crm"],
    enquiryLabel: "Customer platforms & SaaS",
  },
  {
    id: "mobile-products",
    aliases: ["mobile-apps"],
    navLabel: "Mobile products",
    cardTitle: "Mobile products",
    cardBenefit:
      "Ship fast iOS and Android products from a single, dependable codebase.",
    eyebrow: "Mobile products",
    title: "Put your product in your customers' hands.",
    pageTitle: "Mobile apps that feel fast, work offline and ship on both stores.",
    tagline:
      "Cross-platform iOS and Android applications built with Flutter for reliable, native-feeling performance.",
    summary:
      "We design and engineer mobile apps from user experience through App Store and Google Play release, using a single Flutter codebase with offline-first data and targeted notifications.",
    problem:
      "Building and maintaining separate iOS and Android codebases doubles effort and slows releases. Poor offline handling and heavy screens lose users precisely when connectivity is weak.",
    approach:
      "We prioritise the journeys that matter most on mobile, design an interface that feels native on each platform and engineer offline-first storage with reliable background sync. One codebase keeps quality consistent and releases faster.",
    benefits: [
      "One Flutter codebase for iOS and Android, reducing build and maintenance cost",
      "Offline-first storage so core content and tasks keep working without a connection",
      "Push notifications and device integrations that bring users back",
      "Complete App Store and Google Play submission support",
    ],
    deliverables: [
      {
        name: "Single-codebase iOS and Android app",
        description:
          "Cross-platform Flutter application engineered for smooth, native-feeling performance on both stores.",
      },
      {
        name: "Offline-first local storage and sync",
        description:
          "Local SQLite or Isar databases that sync cleanly when connectivity returns.",
      },
      {
        name: "Push notifications and device features",
        description:
          "Targeted messaging, background media, biometrics, camera or audio integrations as needed.",
      },
      {
        name: "App Store and Google Play release management",
        description:
          "Store listings, review guideline preparation, release builds and update support.",
      },
      {
        name: "Product design for mobile",
        description:
          "User flows and interface design shaped around small screens, touch targets and real usage contexts.",
      },
    ],
    tech: [
      "Flutter",
      "Dart",
      "Firebase",
      "SQLite / Isar",
      "Push notifications",
      "REST / GraphQL",
    ],
    technicalNotes: [
      "Biometric authentication (Face ID / fingerprint)",
      "Offline-first caching and background synchronisation",
      "Real-time push notifications and in-app messaging",
      "Release automation and store submission support",
    ],
    illustration: "mobile-products",
    image: {
      src: "/case-studies/manna-home.png",
      alt: "Manna Bible mobile app home screen with daily devotional, reading tabs and bottom navigation",
      width: 1024,
      height: 466,
      label: "Manna Bible · daily devotional app",
      caption:
        "Real client work: Manna Bible mobile app home screen.",
    },
    caseStudySlugs: ["manna-bible"],
    enquiryLabel: "Mobile app",
  },
  {
    id: "automation-ai",
    aliases: ["ai-agents", "ai-solutions"],
    navLabel: "AI & automation",
    cardTitle: "AI & automation",
    cardBenefit:
      "Automate repetitive workflows and connect AI where it earns its place.",
    eyebrow: "AI & automation",
    title: "Take repetitive work out of the business.",
    pageTitle: "Automation and practical AI that removes operational drag.",
    tagline:
      "Workflow automation and AI agents connected directly to your tools, databases and customer channels.",
    summary:
      "We automate high-volume, rules-based work — lead routing, follow-ups, customer replies, invoice chasing and data sync — and apply AI where it genuinely improves speed or quality, with human oversight built in.",
    problem:
      "Sales, support and operations teams lose hours every week to repetitive tasks: copying data between tools, chasing unpaid invoices, answering the same questions and following up inconsistently.",
    approach:
      "We start with the workflow, not the model. Rules and integrations handle predictable steps; AI handles language-heavy work grounded in your own documents. Every automated flow includes clear escalation paths and logs so your team stays in control.",
    benefits: [
      "Faster response times to leads and customers, including outside working hours",
      "Fewer manual handoffs and data-entry errors across your tools",
      "Consistent follow-up on leads, invoices and support requests",
      "Human oversight and escalation paths for sensitive conversations",
    ],
    deliverables: [
      {
        name: "WhatsApp and web lead routing",
        description:
          "Capture inquiries and route them instantly to the right person with full context attached.",
      },
      {
        name: "AI customer support assistants",
        description:
          "Private-document-grounded assistants that answer common questions on your website or WhatsApp and hand off when needed.",
      },
      {
        name: "Automated follow-up and collections",
        description:
          "Trigger-based reminders for leads, renewals and overdue invoices.",
      },
      {
        name: "Workflow and webhook orchestration",
        description:
          "Connecting CRM, databases, accounting and messaging tools into one reliable flow.",
      },
      {
        name: "Human-in-the-loop review",
        description:
          "Approval steps and audit logs for actions that need a person before sending or committing.",
      },
    ],
    tech: [
      "Python",
      "Node.js",
      "WhatsApp Cloud API",
      "Claude, OpenAI and Gemini APIs",
      "LangGraph",
      "Vector databases",
      "Model Context Protocol",
    ],
    technicalNotes: [
      "Multi-agent workflows with human escalation checkpoints",
      "Retrieval over private company documentation (RAG)",
      "Private data handling and access controls agreed per project",
      "Integrations through APIs, webhooks and scheduled jobs",
    ],
    illustration: "automation-ai",
    image: {
      src: "/products/vibecoding-grading.png",
      alt: "Vibe Coding Codex live AI grading engine scoring a build mission across engineering checks",
      width: 1440,
      height: 836,
      label: "Vibe Coding Codex · AI grading engine",
      caption:
        "Live product: Vibe Coding Codex AI grading engine.",
    },
    caseStudySlugs: ["nissie-shelters", "scalewealth-crm"],
    enquiryLabel: "AI & automation",
  },
  {
    id: "strategy-architecture",
    aliases: ["strategy-advisory"],
    navLabel: "Strategy & architecture",
    cardTitle: "Strategy & architecture",
    cardBenefit:
      "Turn a business bottleneck into a clear, costed technical roadmap.",
    eyebrow: "Strategy & architecture",
    title: "Know exactly what to build before you invest.",
    pageTitle: "Technical strategy and architecture that de-risks the build.",
    tagline:
      "Clear product roadmaps, system architecture and technical audits before committing to a major engineering spend.",
    summary:
      "For teams who need clarity before building: we audit existing systems, define requirements, design the architecture and produce an actionable, phased roadmap in plain English.",
    problem:
      "Building software without a rigorous blueprint leads to scope creep, architecture dead-ends and budget spent on the wrong priorities. Existing systems can also hide security, performance and maintainability risks.",
    approach:
      "We examine the commercial goal, the current systems and the constraints, then produce practical artefacts your team and future engineers can use: architecture diagrams, data models, API contracts, a prioritised scope and realistic cost ranges.",
    benefits: [
      "A clear, shared definition of what to build and what to leave out",
      "Architecture and scope decisions made before costly development starts",
      "Visibility into technical risks and technical debt in existing systems",
      "A phased roadmap your team can budget and execute with confidence",
    ],
    deliverables: [
      {
        name: "Technical feasibility and architecture blueprint",
        description:
          "System architecture, integration map and infrastructure considerations for the proposed product.",
      },
      {
        name: "Codebase and security review",
        description:
          "A structured review of an existing repository covering security, performance and maintainability risks.",
      },
      {
        name: "AI opportunity mapping and ROI scoping",
        description:
          "A workflow review that identifies where automation or AI is worth investing in — and where it is not.",
      },
      {
        name: "MVP scope and phased roadmap",
        description:
          "An itemised scope and milestone plan that keeps the first release focused and on budget.",
      },
      {
        name: "Database and API specifications",
        description:
          "Entity-relationship models, API contracts and data-flow documentation ready for engineering.",
      },
    ],
    tech: [
      "Figma",
      "Architecture blueprints",
      "PostgreSQL schema design",
      "OpenAPI specifications",
      "Docker",
      "Cloudflare / AWS",
    ],
    technicalNotes: [
      "Interactive architecture diagrams and written specifications",
      "Database schema and API contract documentation",
      "Prioritised backlog with phased delivery milestones",
      "Findings presented in plain business language",
    ],
    illustration: "strategy-architecture",
    caseStudySlugs: [],
    enquiryLabel: "Product strategy & architecture",
  },
];

export const serviceById = Object.fromEntries(
  servicesData.map((service) => [service.id, service])
) as Record<string, Service>;

/** Resolve canonical service IDs and legacy aliases. */
export function resolveService(id: string): Service | undefined {
  if (serviceById[id]) return serviceById[id];
  return servicesData.find((service) => service.aliases.includes(id));
}

export function getAllServiceRouteIds(): string[] {
  return servicesData.flatMap((service) => [service.id, ...service.aliases]);
}

export function getServiceFaqs(service: Service): FaqItem[] {
  const timeline = generalFaqs.find((faq) =>
    faq.question.startsWith("How long")
  );
  const cost = generalFaqs.find((faq) => faq.question.startsWith("How much"));
  const ownership = generalFaqs.find((faq) =>
    faq.question.startsWith("Who owns")
  );
  const support = generalFaqs.find((faq) =>
    faq.question.startsWith("Do you provide support")
  );
  const customisation: FaqItem = {
    question: `How is ${service.cardTitle.toLowerCase()} scoped?`,
    answer:
      "We start with a short discovery conversation, review your workflow and systems, then send a written proposal with scope, milestones, timeline and fees. Work begins only after you approve that scope.",
  };
  return [customisation, timeline, cost, ownership, support].filter(
    (faq): faq is FaqItem => Boolean(faq)
  );
}
