import type { FaqItem } from "./site";

export type ProductKind = "live" | "solution";

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductCapability {
  title: string;
  description: string;
}

export interface ProductStep {
  title: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  /** Other names used for this product in existing materials. */
  aka?: string;
  category: string;
  targetIndustry: string;
  kind: ProductKind;
  kindLabel: string;
  tagline: string;
  positioning: string;
  description: string;
  problem: string;
  howItWorks: ProductStep[];
  benefits: string[];
  capabilities: ProductCapability[];
  images: ProductImage[];
  demoUrl?: string;
  caseStudySlug?: string;
  integrations: string[];
  tech: string[];
  pricingNote: string;
  timelineNote: string;
  /** Used for products without approved screenshots. */
  illustration:
    | "school"
    | "property"
    | "mobile"
    | "care"
    | "hospitality"
    | "growth"
    | "sales"
    | "conversion"
    | "visibility"
    | "automation";
}

const defaultPricingNote =
  "Pricing is scoped per organisation and confirmed in your written proposal before work begins.";
const defaultTimelineNote =
  "Timeline and milestones are confirmed in your written proposal once scope and required inputs are agreed.";

export const products: Product[] = [
  /* ── Live products and client platforms ─────────────────────── */
  {
    id: "eduthoram-os",
    name: "EduThoramOS",
    category: "School Management Platform",
    targetIndustry:
      "Private schools, academies, colleges and multi-campus school groups",
    kind: "live",
    kindLabel: "Live product",
    tagline: "Manage school operations from one platform.",
    positioning:
      "A multi-campus school management system covering tuition, records, timetables, transport and parent communication.",
    description:
      "EduThoramOS brings fee collection, digital receipts, continuous assessment, report cards, timetables and parent alerts into one role-based portal. School leaders get a clear view across campuses, while teachers and administrators spend far less time on manual paperwork.",
    problem:
      "Manual receipt books, spreadsheets and paper result sheets make school administration slow and error-prone. Fee records are difficult to reconcile, report cards take weeks to prepare and parents wait too long for updates.",
    howItWorks: [
      {
        title: "Configure campuses and roles",
        description:
          "Set up campuses, classes, subjects, fee schedules and permissions for proprietors, principals, teachers, accountants, parents and students.",
      },
      {
        title: "Connect payments and messaging",
        description:
          "Connect Paystack for tuition collection, then enable WhatsApp and SMS alerts for receipts, attendance and published results.",
      },
      {
        title: "Run daily school operations",
        description:
          "Record attendance, publish timetables, manage transport routes and reconcile payments from one dashboard.",
      },
      {
        title: "Publish verifiable results",
        description:
          "Compute continuous assessment scores, generate PDF report cards and share QR-verifiable results with parents.",
      },
    ],
    benefits: [
      "Automated tuition collection with instant digital receipts and bank reconciliation",
      "Report card computation in under 30 seconds per class instead of weeks",
      "Student, academic and billing records managed in one place",
      "Parent updates by WhatsApp and SMS for fees, attendance and results",
      "QR-based result verification that makes forged receipts or results easy to detect",
    ],
    capabilities: [
      {
        title: "Automated tuition and receipts",
        description:
          "Paystack payment collection with instant bank webhooks and digital receipts for every payment.",
      },
      {
        title: "Continuous assessment and report cards",
        description:
          "Algorithmic CA grade computation and a dynamic PDF report card generator for each class.",
      },
      {
        title: "QR result verification",
        description:
          "Tamper-evident result verification so parents and institutions can confirm published results.",
      },
      {
        title: "Parent alert gateway",
        description:
          "Automated WhatsApp and SMS notifications for fee receipts, attendance and results.",
      },
      {
        title: "Multi-role portals",
        description:
          "Separate, permission-controlled views for proprietors, principals, teachers, accountants, parents and students.",
      },
      {
        title: "Timetables and transport",
        description:
          "Interactive timetables plus a school transport tracker for routes and fleet logistics.",
      },
    ],
    images: [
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
        alt: "EduThoramOS guidance screen",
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
    demoUrl: "https://eduthoramos.web.app",
    caseStudySlug: "eduthoram-portal",
    integrations: ["Paystack", "WhatsApp Cloud API", "SMS gateway"],
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Paystack API",
      "Tailwind CSS",
      "Docker",
    ],
    pricingNote: defaultPricingNote,
    timelineNote:
      "Turnkey deployments are typically quoted at 7–10 days once scope, school data and configuration requirements are ready.",
    illustration: "school",
  },
  {
    id: "proptech-crm",
    name: "Scale Wealth",
    aka: "ScaleWealth Estate · PropCRM",
    category: "Real Estate & Brokerage CRM",
    targetIndustry: "Real estate developers, agencies and brokerages",
    kind: "live",
    kindLabel: "Live product",
    tagline: "Manage properties, agents and deal pipelines from one place.",
    positioning:
      "A brokerage CRM and agency operations platform covering lead sourcing, inspection scheduling, deal stages and revenue tracking.",
    description:
      "Scale Wealth brings property inventory, agent activity, buyer leads and sales performance into one workspace. Automated lead sourcing helps agencies find new prospects, while multi-stage pipelines and a shared inspection calendar keep every deal moving.",
    problem:
      "Brokerages often manage scattered property lists, untracked inspections, manual prospecting and fragmented sales data. The result is stalled deal pipelines and limited visibility into agent and revenue performance.",
    howItWorks: [
      {
        title: "Centralise inventory and contacts",
        description:
          "Keep property listings, buyer and seller contacts, partner commissions and agent assignments in one database.",
      },
      {
        title: "Source and route leads",
        description:
          "Use Google Places integration to discover prospects and route inbound web or WhatsApp inquiries to agents.",
      },
      {
        title: "Manage stages and inspections",
        description:
          "Track every opportunity from Contacted to Inspection Booked, Negotiation and Closed, supported by a central inspection calendar and task dispatch.",
      },
      {
        title: "Monitor revenue goals",
        description:
          "Review pipeline value, closed transactions and monthly revenue goals on live operational dashboards.",
      },
    ],
    benefits: [
      "One pipeline from first contact to closed deal",
      "Automated prospect discovery through the Google Places API",
      "Centralised inspection calendar and agent task dispatch",
      "Clear visibility into partner commissions and agent activity",
      "Real-time revenue goal tracking",
    ],
    capabilities: [
      {
        title: "Multi-stage deal pipeline",
        description:
          "Track opportunities from inquiry through inspection, negotiation and closing.",
      },
      {
        title: "Lead intake and agent routing",
        description:
          "Capture web and WhatsApp inquiries with round-robin assignment to available agents.",
      },
      {
        title: "Property inventory",
        description:
          "Manage listings, image galleries, price sheets and video tours from one catalogue.",
      },
      {
        title: "Inspection dispatch calendar",
        description:
          "Schedule inspections and send automated buyer and agent reminders.",
      },
      {
        title: "Commission reconciliation",
        description:
          "Monitor partner commissions alongside sales rep performance.",
      },
      {
        title: "Google Places lead sourcing",
        description:
          "Discover and enrich local prospects without manual directory research.",
      },
    ],
    images: [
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
    caseStudySlug: "scalewealth-crm",
    integrations: ["Google Places API", "WhatsApp", "Web lead forms"],
    tech: [
      "Next.js",
      "TypeScript",
      "Google Places API",
      "PostgreSQL",
      "Node.js",
      "Tailwind CSS",
      "Docker",
    ],
    pricingNote: defaultPricingNote,
    timelineNote:
      "Turnkey deployments are typically quoted at 7–10 days once configuration and data requirements are confirmed.",
    illustration: "property",
  },
  {
    id: "manna-mobile",
    name: "Manna Bible",
    aka: "Manna Custom Ministry App",
    category: "Faith & Community Mobile App",
    targetIndustry: "Faith communities, ministries and publishers",
    kind: "live",
    kindLabel: "Live product",
    tagline:
      "Scripture reading, devotionals and community in one mobile experience.",
    positioning:
      "An offline-first Bible reading and community platform, also available as a custom ministry edition built on the same foundation.",
    description:
      "Manna Bible combines daily devotionals, a distraction-free scripture reader, reflection journaling and community fellowship feeds in one app. Reading works offline first, while synced notes, reading streaks and community posts keep members connected. Ministries can also configure custom editions under their own brand.",
    problem:
      "Many scripture apps feel cluttered or depend on a constant connection. Ministries also need a way to bring daily devotionals, teaching media and community discussion together in a branded mobile home.",
    howItWorks: [
      {
        title: "Choose the edition",
        description:
          "Use Manna Bible as a scripture and community product, or configure a custom ministry edition with your own branding and content.",
      },
      {
        title: "Read and reflect offline",
        description:
          "Chapters, search and saved reflections are cached locally for instant access, then synced when a connection returns.",
      },
      {
        title: "Share and discuss",
        description:
          "Members post testimonies, join prayer groups, follow reading challenges and attach sermon media to reflections.",
      },
      {
        title: "Publish and engage",
        description:
          "Publish daily devotionals, send targeted notifications and follow reading streaks and community activity.",
      },
    ],
    benefits: [
      "Offline-first reading with instant chapter loading and full-text search",
      "Reflection journaling with sermon audio and YouTube attachments",
      "Community feeds, prayer groups and reading challenges",
      "Daily devotionals with reading streak tracking",
      "Single Flutter codebase for iOS and Android",
    ],
    capabilities: [
      {
        title: "Offline-first scripture reader",
        description:
          "Local SQLite caching keeps chapters and search responsive without a network connection.",
      },
      {
        title: "Daily devotionals and streaks",
        description:
          "A daily reading rhythm with streak tracking and bookmarks.",
      },
      {
        title: "Reflection journal",
        description:
          "Rich notes with sermon audio and YouTube media attachments.",
      },
      {
        title: "Community fellowship",
        description:
          "Testimony posts, prayer groups, reading challenges and comment threads.",
      },
      {
        title: "Custom ministry editions",
        description:
          "Branded iOS and Android apps built on the Manna foundation for ministries and churches.",
      },
      {
        title: "Push notifications",
        description:
          "Targeted reminders for devotionals, community replies and reading plans.",
      },
    ],
    images: [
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
    caseStudySlug: "manna-bible",
    integrations: ["Firebase", "Push notifications", "YouTube media embeds"],
    tech: ["Flutter", "Dart", "TypeScript", "Firebase", "SQLite", "Node.js"],
    pricingNote: defaultPricingNote,
    timelineNote:
      "Mobile builds are typically quoted at 14–21 days under our Mobile App & AI Automation package. Final timelines are confirmed in your proposal.",
    illustration: "mobile",
  },
  {
    id: "vibe-coding-codex",
    name: "Vibe Coding Codex",
    category: "AI Engineering Education Platform",
    targetIndustry:
      "Developers, technical teams and organisations adopting AI-assisted software development",
    kind: "live",
    kindLabel: "Live product",
    tagline: "A practice ground for building real software with AI.",
    positioning:
      "A mission-based learning platform that takes builders from prompt to deployed product through a browser workspace, reference codex and automated grading.",
    description:
      "Vibe Coding Codex is a practice ground for AI software builders. Instead of stopping at tutorials, it guides learners through graded build missions with a browser-based workspace, prompt library, MCP blueprints, reference codex and a live AI grading engine. The platform is aimed at developers using tools such as Claude Code, Cursor and other AI coding assistants.",
    problem:
      "Most AI coding tutorials stop at toy demos. Builders need a structured path that shows them how to plan, build, review and deploy real applications with AI tools.",
    howItWorks: [
      {
        title: "Start a build mission",
        description:
          "Choose a mission and work through the brief, build, grade and deploy stages, starting with Mission 01.",
      },
      {
        title: "Build in the browser workspace",
        description:
          "Write and preview code in the workspace IDE, using the Prompt Library, AI frameworks and MCP blueprints as reference material.",
      },
      {
        title: "Grade against engineering dimensions",
        description:
          "Run automated grading that reviews prompt quality, security, code and type conformance, UI/UX and deployment readiness.",
      },
      {
        title: "Deploy and showcase",
        description:
          "Ship finished projects to a live URL and build a verified builder profile through graded mission output.",
      },
    ],
    benefits: [
      "14 graded build missions that take projects from brief to live deployment",
      "Browser-based workspace IDE with file explorer and live preview sandbox",
      "Prompt Library covering Claude, Cursor, GitHub Copilot and other AI coding tools",
      "Codex reference library, AI frameworks and 8+ MCP blueprints",
      "Live AI grading engine with feedback across six engineering dimensions",
    ],
    capabilities: [
      {
        title: "Graded build missions",
        description:
          "Fourteen flagship missions, from a developer portfolio and prompt vault to an e-commerce storefront and a custom MCP task server.",
      },
      {
        title: "Browser workspace IDE",
        description:
          "A browser-based code editor with file explorer and live preview sandbox for building inside the lesson flow.",
      },
      {
        title: "Prompt Library",
        description:
          "Production-ready prompts for Claude, Cursor, GitHub Copilot, ChatGPT and other AI coding tools, filterable by category, tool and difficulty.",
      },
      {
        title: "Codex library",
        description:
          "Reference documentation systems covering AI-assisted engineering, prompt engineering, visual frameworks and terminology.",
      },
      {
        title: "MCP registry and utilities",
        description:
          "1-click MCP blueprints plus a System Prompt Analyzer, AI Frameworks Library and Gauntlet Debugger for day-to-day building.",
      },
      {
        title: "Live AI grading engine",
        description:
          "Automated review of mission output across six engineering dimensions, with actionable feedback before deployment.",
      },
    ],
    images: [
      {
        src: "/products/vibecoding-home.png",
        alt: "Vibe Coding Codex homepage — Stop watching tutorials. Start shipping real AI apps.",
        width: 1440,
        height: 718,
      },
      {
        src: "/products/vibecoding-grading.png",
        alt: "Vibe Coding Codex live AI mission grading engine",
        width: 1440,
        height: 836,
      },
      {
        src: "/products/vibecoding-missions.png",
        alt: "Vibe Coding Codex flagship build missions, including the custom MCP task server",
        width: 1440,
        height: 700,
      },
    ],
    demoUrl: "https://vibecodingcodex.com",
    integrations: [],
    tech: [],
    pricingNote:
      "Plans and current pricing for Vibe Coding Codex are published on vibecodingcodex.com.",
    timelineNote:
      "Vibe Coding Codex is self-serve: create an account and begin with Mission 01, which the platform lists as free.",
    illustration: "automation",
  },

  /* ── Productised solutions (existing catalogue, awaiting public case studies) */
  {
    id: "careflow-suite",
    name: "CareFlow Hospital Suite",
    category: "Clinical Operations & Patient Portal",
    targetIndustry: "Private hospitals, diagnostic centres and specialist clinics",
    kind: "solution",
    kindLabel: "Productised solution",
    tagline:
      "Run clinical billing, patient records and appointments from one system.",
    positioning:
      "A hospital operations suite connecting billing, electronic medical records, patient booking and reminders.",
    description:
      "CareFlow replaces paper patient folders and disconnected billing tools with a secure, cloud-backed operations system. Outpatient, pharmacy and laboratory charges stay linked to the patient record, while automated reminders help reduce missed appointments.",
    problem:
      "Paper folders, fragmented billing and manual appointment reminders create revenue leakage, slow patient check-in and avoidable no-shows.",
    howItWorks: [
      {
        title: "Configure services and teams",
        description:
          "Set up consultation types, laboratory and pharmacy items, clinician availability and staff roles.",
      },
      {
        title: "Register and book patients",
        description:
          "Create digital patient records and let patients self-book into real-time clinician availability.",
      },
      {
        title: "Bill and reconcile",
        description:
          "Capture consultation, laboratory and pharmacy charges against the patient record and reconcile daily cash and HMO claims.",
      },
      {
        title: "Follow up automatically",
        description:
          "Send WhatsApp appointment confirmations and medication reminders, and flag low stock or expiring pharmacy items.",
      },
    ],
    benefits: [
      "One bill covering consultation, laboratory and pharmacy charges",
      "Role-controlled access to electronic medical records",
      "Online self-booking tied to real clinician availability",
      "Automated appointment confirmations and medication reminders",
      "Pharmacy stock and expiry visibility",
      "Daily cash reconciliation and HMO claim tracking",
    ],
    capabilities: [
      {
        title: "Point-of-sale clinical billing",
        description:
          "Capture consultation, laboratory and pharmacy charges in one bill to reduce missed revenue.",
      },
      {
        title: "Electronic medical records",
        description:
          "Digital patient folders with confidential, role-based access.",
      },
      {
        title: "Online patient booking",
        description:
          "Self-service appointments based on real-time doctor availability.",
      },
      {
        title: "WhatsApp confirmations and reminders",
        description:
          "Automated appointment confirmations and medication alerts.",
      },
      {
        title: "Pharmacy inventory",
        description:
          "Expiry tracking with low-stock alerts for pharmacy teams.",
      },
      {
        title: "Cash and HMO reconciliation",
        description:
          "Daily reconciliation dashboards and HMO claim processing support.",
      },
    ],
    images: [],
    integrations: ["WhatsApp", "SMS", "Online booking"],
    tech: [],
    pricingNote: defaultPricingNote,
    timelineNote: defaultTimelineNote,
    illustration: "care",
  },
  {
    id: "directstay-engine",
    name: "DirectStay Booking Engine",
    category: "Hospitality & Short-Let Booking",
    targetIndustry:
      "Boutique hotels, short-let operators and serviced apartments",
    kind: "solution",
    kindLabel: "Productised solution",
    tagline:
      "Take direct bookings and answer guest questions around the clock.",
    positioning:
      "A direct booking website and guest concierge workflow for hotels, short-lets and serviced apartments.",
    description:
      "DirectStay gives a property its own booking engine with online checkout, calendar synchronisation and an automated WhatsApp guest concierge. Operations tools cover guest verification, digital check-in, housekeeping and maintenance requests.",
    problem:
      "OTA commissions reduce margins, while repetitive guest questions and manual calendar updates consume staff time and create booking errors.",
    howItWorks: [
      {
        title: "Publish rooms and rates",
        description:
          "Add apartments or room types, rates, photos, house rules and deposit rules to your booking engine.",
      },
      {
        title: "Sync calendars and payments",
        description:
          "Connect Paystack or Stripe checkout and synchronise availability with external channels through iCal.",
      },
      {
        title: "Automate the guest journey",
        description:
          "Send booking confirmations, check-in details and house rules, and let an AI concierge answer common questions on WhatsApp.",
      },
      {
        title: "Coordinate operations",
        description:
          "Track guest registration, check-out inspection checklists, housekeeping and maintenance tasks.",
      },
    ],
    benefits: [
      "Direct reservation checkout without relying solely on OTA commissions",
      "Two-way iCal calendar synchronisation with external channels",
      "Automated WhatsApp guest concierge for common questions",
      "Digital guest registration and check-in",
      "Security deposit holds and structured check-out inspections",
      "Housekeeping and maintenance dispatch board",
    ],
    capabilities: [
      {
        title: "Direct booking engine",
        description:
          "A branded reservation flow with online card or bank payment checkout.",
      },
      {
        title: "Two-way calendar sync",
        description:
          "iCal synchronisation with channels such as Airbnb, Booking.com and Vrbo.",
      },
      {
        title: "AI WhatsApp concierge",
        description:
          "Automated replies covering Wi-Fi, directions, house rules and check-in questions.",
      },
      {
        title: "Deposits and inspections",
        description:
          "Automated deposit holds and digital check-out inspection checklists.",
      },
      {
        title: "Guest verification",
        description:
          "Digital ID verification and check-in registration before arrival.",
      },
      {
        title: "Operations board",
        description:
          "Housekeeping and maintenance requests dispatched to the right team.",
      },
    ],
    images: [],
    integrations: [
      "Paystack",
      "Stripe",
      "iCal calendar sync",
      "WhatsApp Cloud API",
    ],
    tech: [],
    pricingNote: defaultPricingNote,
    timelineNote: defaultTimelineNote,
    illustration: "hospitality",
  },
  {
    id: "growth-os",
    name: "Growth OS B2B Engine",
    category: "Pipeline Attribution & Lead Intelligence",
    targetIndustry: "B2B companies, agencies and technology services",
    kind: "solution",
    kindLabel: "Productised solution",
    tagline:
      "See which channels create pipeline and which deals deserve attention.",
    positioning:
      "A revenue attribution and lead intelligence workspace for multi-channel B2B sales and marketing teams.",
    description:
      "Growth OS brings outbound and inbound funnel data into a single view, with multi-touch attribution and lead scoring models so marketing and sales teams can focus on the prospects most likely to convert.",
    problem:
      "When campaigns, leads and revenue live in separate tools, teams cannot easily tell which channels create qualified pipeline or where follow-up is being wasted.",
    howItWorks: [
      {
        title: "Connect sources",
        description:
          "Bring campaign, website, CRM and lead-source data into a unified pipeline model.",
      },
      {
        title: "Model attribution",
        description:
          "Apply multi-touch attribution rules to connect revenue with the channels that influenced it.",
      },
      {
        title: "Score and prioritise",
        description:
          "Use predictive lead scoring to highlight high-value prospects for sales follow-up.",
      },
      {
        title: "Review performance",
        description:
          "Track pipeline and channel performance on shared dashboards.",
      },
    ],
    benefits: [
      "Multi-touch revenue attribution across channels",
      "Unified lead profile database",
      "Lead value scoring to focus sales effort",
      "Real-time pipeline dashboards",
    ],
    capabilities: [
      {
        title: "Revenue attribution models",
        description: "Multi-touch models that connect pipeline to channels.",
      },
      {
        title: "Unified lead profiles",
        description: "One database for prospect and customer activity.",
      },
      {
        title: "Predictive lead scoring",
        description: "Surface prospects with the highest predicted value.",
      },
      {
        title: "Real-time dashboards",
        description: "Monitor pipeline health and channel performance.",
      },
    ],
    images: [],
    integrations: ["HubSpot", "Salesforce", "Segment"],
    tech: [],
    pricingNote: defaultPricingNote,
    timelineNote: defaultTimelineNote,
    illustration: "growth",
  },
  {
    id: "ai-sales-engine",
    name: "AI Sales Engine",
    category: "Outbound Lead Automation",
    targetIndustry: "Agencies, B2B SaaS and high-ticket consultants",
    kind: "solution",
    kindLabel: "Productised solution",
    tagline:
      "Automate prospect sourcing, verification and multi-channel follow-up.",
    positioning:
      "An outbound automation engine that sources prospects, validates contact details and runs multi-channel follow-up sequences.",
    description:
      "The AI Sales Engine handles repetitive top-of-funnel work: sourcing target accounts, validating contact details and initiating multi-channel follow-up. It is designed to support a sales team, with replies handed back to people for conversation.",
    problem:
      "Sales teams lose hours to manual prospect research, bounced contact data and inconsistent follow-up across channels.",
    howItWorks: [
      {
        title: "Define the ideal customer profile",
        description:
          "Set the sectors, company sizes, roles and locations you want to reach.",
      },
      {
        title: "Source and verify prospects",
        description:
          "Discover matching companies and contacts, then validate emails and phone numbers before outreach.",
      },
      {
        title: "Run multi-channel sequences",
        description:
          "Coordinate follow-up across WhatsApp, email and LinkedIn with clear hand-off rules.",
      },
      {
        title: "Book meetings",
        description:
          "Route interested replies into your calendar or sales team for human follow-up.",
      },
    ],
    benefits: [
      "Dynamic prospect sourcing against your target criteria",
      "Contact verification before outreach to reduce bounces",
      "Coordinated sequences across WhatsApp, email and LinkedIn",
      "Automated meeting booking for interested prospects",
    ],
    capabilities: [
      {
        title: "Prospect sourcing",
        description: "Build targeted account and contact lists automatically.",
      },
      {
        title: "Contact validation",
        description: "Verify email and phone details before sequences begin.",
      },
      {
        title: "Multi-channel sequencing",
        description: "Coordinate WhatsApp, email and LinkedIn follow-up.",
      },
      {
        title: "Meeting booking",
        description: "Hand interested replies to your calendar and team.",
      },
    ],
    images: [],
    integrations: ["WhatsApp", "Email", "LinkedIn", "Calendar booking"],
    tech: [],
    pricingNote: defaultPricingNote,
    timelineNote: defaultTimelineNote,
    illustration: "sales",
  },
  {
    id: "conversion-lab",
    name: "Conversion Lab",
    category: "Conversion Optimisation & Experimentation",
    targetIndustry: "E-commerce, fintech and digital brands",
    kind: "solution",
    kindLabel: "Productised solution",
    tagline:
      "Test onboarding, copy and checkout changes without slowing your team down.",
    positioning:
      "An experimentation toolkit for testing sign-up forms, headlines and onboarding flows with measurable evidence.",
    description:
      "Conversion Lab helps teams stop guessing which landing page or sign-up flow performs better. It supports structured A/B experiments, headline testing, scroll tracking and onboarding drop-off analysis.",
    problem:
      "Paid traffic is often sent to sign-up and checkout flows that have never been properly tested, so small friction points quietly reduce conversion.",
    howItWorks: [
      {
        title: "Define an experiment",
        description:
          "Choose the form, heading or onboarding step you want to test.",
      },
      {
        title: "Launch variants",
        description:
          "Serve alternate versions to visitors on Next.js, React or standard HTML5 pages.",
      },
      {
        title: "Observe behaviour",
        description:
          "Use scroll heatmaps and drop-off alerts to see where users hesitate or leave.",
      },
      {
        title: "Roll out the winner",
        description:
          "Promote the variant that performs best and archive the learning.",
      },
    ],
    benefits: [
      "Structured A/B experiments on forms and key journeys",
      "Headline and copy variant testing",
      "Visual scroll heatmaps",
      "Onboarding drop-off alerts",
    ],
    capabilities: [
      {
        title: "A/B form experiments",
        description: "Compare variants with controlled traffic splits.",
      },
      {
        title: "Dynamic headline testing",
        description: "Test alternative value propositions on landing pages.",
      },
      {
        title: "Scroll heatmaps",
        description: "See how far visitors progress through key pages.",
      },
      {
        title: "Drop-off alerts",
        description: "Flag steps in onboarding where users abandon.",
      },
    ],
    images: [],
    integrations: [],
    tech: ["Next.js", "React", "HTML5"],
    pricingNote: defaultPricingNote,
    timelineNote: defaultTimelineNote,
    illustration: "conversion",
  },
  {
    id: "brand-visibility",
    name: "Brand Visibility Engine",
    category: "Organic Search & Editorial Distribution",
    targetIndustry: "Corporate organisations and scaling brands",
    kind: "solution",
    kindLabel: "Productised solution",
    tagline: "Turn search demand into a consistent publishing engine.",
    positioning:
      "An editorial and search visibility workflow covering keyword planning, content production and announcement distribution.",
    description:
      "The Brand Visibility Engine helps organisations publish with more consistency. It maps search demand, plans editorial content and distributes announcements across publication channels, with monitoring of backlink authority.",
    problem:
      "Without a repeatable editorial process, valuable search topics are missed and company announcements struggle to earn consistent visibility.",
    howItWorks: [
      {
        title: "Map search demand",
        description:
          "Identify gaps and priority topics with semantic keyword planning.",
      },
      {
        title: "Plan editorial content",
        description:
          "Maintain a publishing calendar tied to priority themes and announcements.",
      },
      {
        title: "Distribute announcements",
        description:
          "Send press releases and updates to relevant publication channels.",
      },
      {
        title: "Monitor authority",
        description:
          "Track backlink and authority signals so effort is focused where it compounds.",
      },
    ],
    benefits: [
      "Semantic keyword planning tied to search demand",
      "Press release and announcement distribution",
      "A consistent editorial content calendar",
      "Backlink authority monitoring",
    ],
    capabilities: [
      {
        title: "Keyword planning",
        description: "Semantic research that surfaces priority search topics.",
      },
      {
        title: "Press distribution",
        description: "Coordinate announcements across publication channels.",
      },
      {
        title: "Editorial calendar",
        description: "Plan and schedule articles and company updates.",
      },
      {
        title: "Authority monitoring",
        description: "Track backlinks and domain authority signals.",
      },
    ],
    images: [],
    integrations: [],
    tech: [],
    pricingNote: defaultPricingNote,
    timelineNote: defaultTimelineNote,
    illustration: "visibility",
  },
  {
    id: "automation-studio",
    name: "Automation Studio",
    category: "Custom Integrations & Workflow Automation",
    targetIndustry: "Mid-sized enterprises, logistics and operations teams",
    kind: "solution",
    kindLabel: "Productised solution",
    tagline: "Connect the systems your team already uses.",
    positioning:
      "Custom API integration, database synchronisation and client portal development for growing operations teams.",
    description:
      "Automation Studio connects internal databases with third-party CRM and communication tools. It covers custom REST or GraphQL APIs, client login and upload portals, automated synchronisation and operational alerting.",
    problem:
      "When data sits in disconnected systems, staff re-enter the same information, errors multiply and customers wait for updates that should be automatic.",
    howItWorks: [
      {
        title: "Map data flows",
        description:
          "Identify the databases, CRMs and communication tools that need to exchange data.",
      },
      {
        title: "Design APIs and portals",
        description:
          "Define REST or GraphQL endpoints and, where needed, client login and upload portals.",
      },
      {
        title: "Automate sync and alerts",
        description:
          "Connect systems through webhooks and scheduled or real-time synchronisation, with Slack or WhatsApp alerts.",
      },
      {
        title: "Monitor and maintain",
        description:
          "Log failures, review throughput and update integrations as systems change.",
      },
    ],
    benefits: [
      "Custom REST and GraphQL APIs",
      "Client login and document upload portals",
      "Automated CRM and database synchronisation",
      "Slack and WhatsApp operational alerts",
    ],
    capabilities: [
      {
        title: "Custom API development",
        description: "REST or GraphQL endpoints tailored to your systems.",
      },
      {
        title: "Client portals",
        description: "Secure login and upload portals for customers or partners.",
      },
      {
        title: "Database and CRM sync",
        description: "Automated data flow between internal and external tools.",
      },
      {
        title: "Webhook alerting",
        description: "Trigger Slack or WhatsApp alerts when events occur.",
      },
    ],
    images: [],
    integrations: ["Salesforce", "Zoho", "HubSpot", "Slack", "WhatsApp"],
    tech: [],
    pricingNote: defaultPricingNote,
    timelineNote: defaultTimelineNote,
    illustration: "automation",
  },
];

export const productById = Object.fromEntries(
  products.map((product) => [product.id, product])
) as Record<string, Product>;

export const liveProducts = products.filter((p) => p.kind === "live");
export const solutionProducts = products.filter((p) => p.kind === "solution");

export function getProduct(id: string): Product | undefined {
  return productById[id];
}

export function getProductFaqs(product: Product): FaqItem[] {
  const faqs: FaqItem[] = [
    {
      question: `Can ${product.name} be customised for our organisation?`,
      answer:
        product.kind === "live"
          ? `Yes. Branding, workflows, user roles and reporting are configured during onboarding, and further customisation can be scoped with our team.`
          : `${product.name} is configured around your workflow and existing tools. Any requirements beyond the core solution are scoped in your written proposal.`,
    },
    {
      question: "How are pricing and timelines determined?",
      answer: `${product.pricingNote} ${product.timelineNote}`,
    },
    {
      question: "Who owns the software and our data?",
      answer:
        "Ownership of custom deliverables and your business data is set out in your agreement. Source code and project IP handover is available on completion, while third-party services and open-source components remain subject to their own terms.",
    },
  ];

  if (product.demoUrl) {
    faqs.push({
      question: "Can we try the product before talking to sales?",
      answer: `Yes. Use the live demo link on this page to explore ${product.name} at your own pace. When you are ready, start a project enquiry and we will arrange a walkthrough for your team.`,
    });
  } else {
    faqs.push({
      question: "Can we see a walkthrough before committing?",
      answer: `Yes. Start a project enquiry or send us a WhatsApp message and tell us which ${product.name} workflows matter most. We will arrange a walkthrough and discuss how the system would fit your operation.`,
    });
  }

  return faqs;
}
