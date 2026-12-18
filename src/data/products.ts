export interface ProductItem {
  id: string;
  name: string;
  category: string;
  targetIndustry: string;
  tagline: string;
  description: string;
  demoUrl?: string;
  demoBadge?: string;
  caseStudyUrl?: string;
  deliverables: string[];
  specs: { label: string; value: string }[];
  timeline: string;
  theme: {
    accent: string;
    glow: string;
    radialGlow: string;
    badgeBg: string;
  };
}

export const productsDetailData: Record<string, ProductItem> = {
  "eduthoram-os": {
    id: "eduthoram-os",
    name: "EduThoramOS",
    category: "Institutional School Management Platform",
    targetIndustry: "Private Schools, Academies & Colleges",
    tagline: "The all-in-one school operating system for tuition, grading & parent alerts.",
    description:
      "EduThoramOS replaces manual receipt books, messy spreadsheets, and end-of-term chaos with a unified multi-campus portal. Automate Paystack tuition fee collection, compute continuous assessment report cards in 30 seconds, and deliver tamper-proof results directly to parents via WhatsApp and SMS.",
    demoUrl: "https://eduthoramos.web.app",
    demoBadge: "Live Demo Available",
    caseStudyUrl: "/case-studies#eduthoram-portal",
    timeline: "Ready to Deploy in 7 – 10 Days",
    deliverables: [
      "Paystack Automated Tuition & Receipt Gateway with instant bank webhooks",
      "Algorithmic Continuous Assessment (CA) & 30-Second PDF Report Card Engine",
      "Tamper-Proof QR Code Result Verification for anti-forgery compliance",
      "Automated WhatsApp & SMS Parent Alert Gateway for fees & attendance",
      "Multi-Role Portals (Proprietor, Principal, Teacher, Accountant, Parent)",
      "Interactive Class Timetables & School Bus Fleet Transportation Tracker",
    ],
    specs: [
      { label: "Report Card Time", value: "< 30s per class" },
      { label: "Receipt Falsification", value: "0% (Eliminated)" },
      { label: "Parent Delivery", value: "Instant WhatsApp & SMS" },
      { label: "Deployment Speed", value: "7 to 10 days" },
    ],
    theme: {
      accent: "text-orange-600 border-orange-600/20 bg-orange-600/5",
      glow: "rgba(234, 88, 12, 0.15)",
      radialGlow: "from-orange-500/10",
      badgeBg: "bg-orange-500/10 text-orange-700 border-orange-500/20",
    },
  },
  "proptech-crm": {
    id: "proptech-crm",
    name: "ScaleWealth / PropCRM",
    category: "Real Estate Brokerage Infrastructure",
    targetIndustry: "Real Estate Developers & Brokerages",
    tagline: "High-velocity property pipeline command and automated lead dispatch.",
    description:
      "ScaleWealth PropCRM consolidates property inventory, sales agents, buyer inquiries, and physical inspection schedules into one command center. Automatically route inbound WhatsApp leads to available agents in 2 seconds, track ₦800M+ in deal stages, and eliminate lost commission records.",
    caseStudyUrl: "/case-studies#scalewealth-crm",
    timeline: "Ready to Deploy in 7 – 12 Days",
    deliverables: [
      "Multi-Stage Deal Pipeline (Inquiry → Inspection → Negotiation → Closed)",
      "Automated WhatsApp & Web Lead Intake with round-robin agent routing",
      "Property Inventory Engine with image galleries, price sheets & video tours",
      "Inspection Dispatch Calendar with automated buyer & agent SMS reminders",
      "Partner Commission Reconciliation & Sales Rep Performance Leaderboards",
      "Google Places / Local Directory Lead Sourcing Integration",
    ],
    specs: [
      { label: "Lead Response Time", value: "< 2 seconds" },
      { label: "Pipeline Tracked", value: "₦800M+ in deals" },
      { label: "Inspection No-Shows", value: "-65% drop" },
      { label: "Deployment Speed", value: "7 to 12 days" },
    ],
    theme: {
      accent: "text-blue-600 border-blue-600/20 bg-blue-600/5",
      glow: "rgba(37, 99, 235, 0.15)",
      radialGlow: "from-blue-500/10",
      badgeBg: "bg-blue-500/10 text-blue-700 border-blue-500/20",
    },
  },
  "admissions-crm": {
    id: "admissions-crm",
    name: "D-Wealth / Admissions CRM",
    category: "Education Consultancy & Admissions CRM",
    targetIndustry: "Study Abroad Agencies & Admissions Teams",
    tagline: "Counselor pipeline command, hot-lead queues & visa milestone tracking.",
    description:
      "Built on the production architecture powering D-Wealth Global (dgncrm.com), Admissions CRM centralizes student applications, parent contacts, document vaults, and counselor outreach velocity into one real-time command center.",
    demoUrl: "https://dgncrm.com",
    demoBadge: "Live CRM Demo",
    caseStudyUrl: "/case-studies#dwealth-crm",
    timeline: "Ready to Deploy in 7 – 12 Days",
    deliverables: [
      "Multi-Stage Student Admissions & Visa Pipeline Tracker",
      "Automated Hot-Lead Priority Queues & Counselor Round-Robin Routing",
      "Centralized Student Document Vault with Expiry & Intake Alerts",
      "Team Performance Command & Bottleneck Velocity Analytics",
      "Parent & Applicant WhatsApp / Email Milestone Notifications",
      "Sub-Second Global Search Across Institutions & Applicants",
    ],
    specs: [
      { label: "Pipelines Tracked", value: "500+ active applicants" },
      { label: "Document Vault", value: "100% centralized" },
      { label: "Counselor Visibility", value: "Real-time velocity logs" },
      { label: "Deployment Speed", value: "7 to 12 days" },
    ],
    theme: {
      accent: "text-indigo-600 border-indigo-600/20 bg-indigo-600/5",
      glow: "rgba(79, 70, 229, 0.15)",
      radialGlow: "from-indigo-500/10",
      badgeBg: "bg-indigo-500/10 text-indigo-700 border-indigo-500/20",
    },
  },
  "careflow-suite": {
    id: "careflow-suite",
    name: "CareFlow Hospital Suite",
    category: "Clinical Operations & Patient Portal",
    targetIndustry: "Private Hospitals, Diagnostic Centers & Specialty Clinics",
    tagline: "Zero-leakage clinical billing, digital EMR & automated WhatsApp reminders.",
    description:
      "CareFlow modernizes clinical operations by replacing paper patient folders with a secure, cloud-backed electronic medical record (EMR). Enable online doctor appointments, reconcile pharmacy and laboratory charges with zero revenue leakage, and slash appointment no-shows with automated WhatsApp confirmations.",
    timeline: "Ready to Deploy in 10 – 14 Days",
    deliverables: [
      "Zero-Leakage Point-of-Sale Billing for consultation, lab, and pharmacy",
      "Digital Electronic Medical Records (EMR) with confidential role access",
      "Online Patient Self-Booking Engine with real-time doctor availability",
      "Automated WhatsApp Appointment Confirmation & 24h Medication Alerts",
      "Pharmacy Inventory & Expiry Tracking with low-stock alerts",
      "Daily Cash Reconciliation & HMO Claim Processing Dashboard",
    ],
    specs: [
      { label: "Billing Revenue Leakage", value: "0% reconciled" },
      { label: "Patient No-Show Rate", value: "-52% drop" },
      { label: "Patient Check-in Time", value: "< 90 seconds" },
      { label: "Deployment Speed", value: "10 to 14 days" },
    ],
    theme: {
      accent: "text-emerald-600 border-emerald-600/20 bg-emerald-600/5",
      glow: "rgba(5, 150, 105, 0.15)",
      radialGlow: "from-emerald-500/10",
      badgeBg: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
    },
  },
  "directstay-engine": {
    id: "directstay-engine",
    name: "DirectStay Booking Engine",
    category: "Hospitality & Short-Let SaaS",
    targetIndustry: "Boutique Hotels, Luxury Short-Lets & Serviced Apartments",
    tagline: "Keep 100% of room revenue with direct booking & 24/7 AI WhatsApp guest concierge.",
    description:
      "Stop losing 15% to 25% of your gross booking revenue to Booking.com and Airbnb commissions. DirectStay gives your property its own luxury booking engine with instant Paystack reservation checkout, calendar synchronization (Airbnb iCal), and an automated 24/7 AI WhatsApp concierge that answers guest questions instantly.",
    timeline: "Ready to Deploy in 5 – 7 Days",
    deliverables: [
      "Direct Room & Apartment Reservation Engine with instant Paystack/Stripe checkout",
      "2-Way Calendar Synchronization (iCal sync with Airbnb, Booking.com, VRBO)",
      "24/7 AI WhatsApp Guest Concierge (Wi-Fi codes, directions, house rules, check-in)",
      "Automated Security Deposit Holds & Check-out Inspection Checklist",
      "Guest ID Verification & Digital Check-In Registration",
      "Housekeeping & Maintenance Dispatch Board",
    ],
    specs: [
      { label: "OTA Commission Saved", value: "15% – 25% saved" },
      { label: "Direct Booking Lift", value: "+42% average" },
      { label: "Guest Concierge Response", value: "< 3 seconds" },
      { label: "Deployment Speed", value: "5 to 7 days" },
    ],
    theme: {
      accent: "text-amber-600 border-amber-600/20 bg-amber-600/5",
      glow: "rgba(217, 119, 6, 0.15)",
      radialGlow: "from-amber-500/10",
      badgeBg: "bg-amber-500/10 text-amber-700 border-amber-500/20",
    },
  },
  "manna-mobile": {
    id: "manna-mobile",
    name: "Manna Custom Ministry App",
    category: "Mobile Application & Community Platform",
    targetIndustry: "Churches, Ministries & Faith Communities",
    tagline: "Custom iOS & Android mobile app for sermons, daily devotionals & member fellowship.",
    description:
      "Built on the engine behind Manna Bible (15,000+ active study sessions), we build custom mobile applications for ministries and churches. Give your congregation a branded mobile home with offline sermon audio, push notifications for morning devotionals, direct digital giving, and interactive prayer community.",
    caseStudyUrl: "/case-studies#manna-bible",
    timeline: "Ready to Deploy in 10 – 14 Days",
    deliverables: [
      "Custom Branded iOS & Android App published to App Store & Google Play",
      "Daily Devotional Engine with push notifications and reading bookmarks",
      "Offline Sermon Audio Player with background playback and notes",
      "Integrated Digital Tithes, Offerings & Project Donations via Paystack/Card",
      "Interactive Member Prayer Requests & Testimony Moderation Board",
      "Event Calendar & Live Stream Notification Broadcasts",
    ],
    specs: [
      { label: "Proven Mobile Sessions", value: "15,000+ on engine" },
      { label: "Platforms Covered", value: "iOS + Android (Single Codebase)" },
      { label: "Offline Capability", value: "100% offline audio & text" },
      { label: "Deployment Speed", value: "10 to 14 days" },
    ],
    theme: {
      accent: "text-violet-600 border-violet-600/20 bg-violet-600/5",
      glow: "rgba(124, 58, 237, 0.15)",
      radialGlow: "from-violet-500/10",
      badgeBg: "bg-violet-500/10 text-violet-700 border-violet-500/20",
    },
  },
  "growth-os": {
    id: "growth-os",
    name: "Growth OS B2B Engine",
    category: "Pipeline Attribution & Lead Intelligence",
    targetIndustry: "B2B Companies, Agencies & Tech Services",
    tagline: "The command center for multi-channel sales pipeline attribution.",
    description:
      "Growth OS consolidates your entire B2B outbound and inbound funnel. Integrate visual attribution pipelines, calculate prospect lifetime value using predictive models, and sync real-time marketing channels under one interface.",
    timeline: "Custom Deployment in 7 – 10 Days",
    deliverables: [
      "Revenue Attribution Multi-touch Models",
      "Unified Lead Profile databases",
      "AI Predictive Lead Value scoring",
      "Real-time Pipeline dashboards",
    ],
    specs: [
      { label: "Sync Latency", value: "< 1.5s" },
      { label: "AI Model Accuracy", value: "94.2%" },
      { label: "Integrations", value: "HubSpot, Salesforce, Segment" },
      { label: "Deployment Speed", value: "7 to 10 days" },
    ],
    theme: {
      accent: "text-cyan-600 border-cyan-600/20 bg-cyan-600/5",
      glow: "rgba(8, 145, 178, 0.15)",
      radialGlow: "from-cyan-500/10",
      badgeBg: "bg-cyan-500/10 text-cyan-700 border-cyan-500/20",
    },
  },
  "ai-sales-engine": {
    id: "ai-sales-engine",
    name: "AI Sales Engine",
    category: "Autonomous Outbound Infrastructure",
    targetIndustry: "Agencies, B2B SaaS & High-Ticket Consultants",
    tagline: "Autonomous prospect sourcing, verification & multi-channel outreach.",
    description:
      "The AI Sales Engine functions as a full-time automated outbound SDR. It sources target records matching your exact ICP parameters, validates emails and phone numbers to guarantee 0% bounces, and initiates multi-channel follow-up sequences automatically.",
    timeline: "Custom Deployment in 5 – 7 Days",
    deliverables: [
      "Dynamic B2B Lead Scraping loops",
      "Active Phone & Email Validation pipelines",
      "Multi-Channel Outreach sequencing (WhatsApp + Email)",
      "Automated Meeting Booking integration",
    ],
    specs: [
      { label: "Email Deliverability", value: "99.8%" },
      { label: "Manual Sourcing Saved", value: "15h/week" },
      { label: "Sequence Channels", value: "WhatsApp, Email, LinkedIn" },
      { label: "Deployment Speed", value: "5 to 7 days" },
    ],
    theme: {
      accent: "text-blue-600 border-blue-600/20 bg-blue-600/5",
      glow: "rgba(37, 99, 235, 0.15)",
      radialGlow: "from-blue-500/10",
      badgeBg: "bg-blue-500/10 text-blue-700 border-blue-500/20",
    },
  },
  "conversion-lab": {
    id: "conversion-lab",
    name: "Conversion Lab",
    category: "Conversion Engineering & Landing Experience",
    targetIndustry: "E-commerce, FinTech & Digital Brands",
    tagline: "High-velocity onboarding, A/B experiments and checkout optimization.",
    description:
      "Stop wasting paid traffic on low-converting signup grids. Conversion Lab deploys real-time A/B visual variants, executes automated copy matching, and generates scroll heatmaps to increase registration rate.",
    timeline: "Custom Deployment in 5 – 7 Days",
    deliverables: [
      "Automated A/B Form experiments",
      "Dynamic Headings copy rotation",
      "Visual User Scroll heatmaps",
      "Onboarding Dropoff alert indexes",
    ],
    specs: [
      { label: "Average Lift", value: "+38%" },
      { label: "Test Setup Time", value: "< 10 min" },
      { label: "Supported Frameworks", value: "Next.js, React, HTML5" },
      { label: "Deployment Speed", value: "5 to 7 days" },
    ],
    theme: {
      accent: "text-emerald-600 border-emerald-600/20 bg-emerald-600/5",
      glow: "rgba(5, 150, 105, 0.15)",
      radialGlow: "from-emerald-500/10",
      badgeBg: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
    },
  },
  "brand-visibility": {
    id: "brand-visibility",
    name: "Brand Visibility Engine",
    category: "Search Dominance & Organic Authority",
    targetIndustry: "Corporate Organizations & Scaling Brands",
    tagline: "Claim high-intent search keywords and distribute automated press.",
    description:
      "Automate your company's organic content lifecycle. The Brand Visibility Engine runs semantic keyword analysis to identify gaps in search results, builds search-optimized articles, and distributes announcements across high-authority publication channels.",
    timeline: "Custom Deployment in 7 – 10 Days",
    deliverables: [
      "Semantic SEO Keyword planners",
      "Press Release publication loops",
      "Automated Editorial content calendars",
      "Backlink Authority monitors",
    ],
    specs: [
      { label: "Average Rank Lift", value: "14 days" },
      { label: "Distribution Reach", value: "120+ Outlets" },
      { label: "SEO Semantic Depth", value: "100%" },
      { label: "Deployment Speed", value: "7 to 10 days" },
    ],
    theme: {
      accent: "text-amber-600 border-amber-600/20 bg-amber-600/5",
      glow: "rgba(217, 119, 6, 0.15)",
      radialGlow: "from-amber-500/10",
      badgeBg: "bg-amber-500/10 text-amber-700 border-amber-500/20",
    },
  },
  "automation-studio": {
    id: "automation-studio",
    name: "Automation Studio",
    category: "Custom API & Database Integration",
    targetIndustry: "Mid-Sized Enterprises & Logistics",
    tagline: "Bespoke database synchronization and custom client portals.",
    description:
      "Bespoke system automation for scaling organizations. Connect internal PostgreSQL databases directly with third-party CRMs, construct customized partner login portals, and establish automated operational loops that save manual entry hours.",
    timeline: "Custom Deployment in 7 – 14 Days",
    deliverables: [
      "Custom REST / GraphQL API setups",
      "Client Login & Upload portals",
      "Automated CRM database syncs",
      "Slack / WhatsApp Alert webhook triggers",
    ],
    specs: [
      { label: "Supported CRMs", value: "Salesforce, Zoho, HubSpot" },
      { label: "Sync Frequency", value: "Real-time Webhook" },
      { label: "API Protocol", value: "REST/GraphQL" },
      { label: "Deployment Speed", value: "7 to 14 days" },
    ],
    theme: {
      accent: "text-purple-600 border-purple-600/20 bg-purple-600/5",
      glow: "rgba(147, 51, 234, 0.15)",
      radialGlow: "from-purple-500/10",
      badgeBg: "bg-purple-500/10 text-purple-700 border-purple-500/20",
    },
  },
};
