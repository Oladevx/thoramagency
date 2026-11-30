"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  Cpu,
  Clock,
  Sparkles,
  ExternalLink,
  Building2,
  GraduationCap,
  Home,
  HeartPulse,
  Hotel,
  Smartphone,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";

// ─── Products Detail Data ───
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

export default function ProductClient() {
  const params = useParams();
  const id = (params?.id as string) || "eduthoram-os";
  const product = productsDetailData[id] || productsDetailData["eduthoram-os"];

  // Simulator Sliders States
  const [val1, setVal1] = useState(1200); // Students / Leads / Properties
  const [val2, setVal2] = useState(85000); // Tuition / Deal Value / Room rate

  if (!product) {
    notFound();
  }

  // ─── Render Specific Interactive Widgets based on Product ID ───
  const renderInteractiveWidget = () => {
    switch (id) {
      case "eduthoram-os":
        // School tuition & hours saved
        const totalTuition = val1 * val2;
        const gradingHoursSaved = Math.round(val1 * 0.4);
        return (
          <div className="space-y-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-orange-600 flex items-center gap-1.5 font-bold">
              <Cpu className="w-4 h-4" /> School Tuition & Efficiency ROI Calculator
            </h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-zinc-600 mb-1">
                  <span>Enrolled Students</span>
                  <span className="text-orange-600 font-bold">{val1.toLocaleString()} students</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="50"
                  value={val1}
                  onChange={(e) => setVal1(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-zinc-600 mb-1">
                  <span>Average Termly Tuition</span>
                  <span className="text-orange-600 font-bold">₦{val2.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="25000"
                  max="500000"
                  step="5000"
                  value={val2}
                  onChange={(e) => setVal2(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                />
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-4 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-zinc-500 font-mono uppercase block">Termly Tuition Handled</span>
                <span className="text-base font-bold text-zinc-900">₦{(totalTuition / 1_000_000).toFixed(1)}M</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 font-mono uppercase block">Teacher Hours Saved</span>
                <span className="text-base font-bold text-emerald-600">{gradingHoursSaved} hrs / term</span>
              </div>
            </div>
          </div>
        );

      case "proptech-crm":
        // Real Estate Pipeline & Commission
        const grossDeals = Math.round(val1 * (val2 / 100));
        const commissionSaved = Math.round(grossDeals * 0.05);
        return (
          <div className="space-y-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-blue-600 flex items-center gap-1.5 font-bold">
              <Cpu className="w-4 h-4" /> Deal Pipeline & Commission Leverage
            </h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-zinc-600 mb-1">
                  <span>Monthly Inbound Buyer Leads</span>
                  <span className="text-blue-600 font-bold">{val1.toLocaleString()} leads</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="2000"
                  step="50"
                  value={val1}
                  onChange={(e) => setVal1(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-zinc-600 mb-1">
                  <span>Average Property Value</span>
                  <span className="text-blue-600 font-bold">₦{(val2 * 500).toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="200000"
                  step="10000"
                  value={val2}
                  onChange={(e) => setVal2(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-4 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-zinc-500 font-mono uppercase block">Est. Closed Deals / Mo</span>
                <span className="text-base font-bold text-zinc-900">{Math.max(1, Math.round(val1 * 0.04))} transactions</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 font-mono uppercase block">Speed to First Contact</span>
                <span className="text-base font-bold text-emerald-600">&lt; 2 seconds</span>
              </div>
            </div>
          </div>
        );

      case "directstay-engine":
        // Hotel OTA commission savings
        const monthlyNights = Math.round(val1 * 22);
        const otaCommissionLost = Math.round(monthlyNights * (val2 / 2) * 0.18);
        return (
          <div className="space-y-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-amber-600 flex items-center gap-1.5 font-bold">
              <Cpu className="w-4 h-4" /> Commission Savings Calculator
            </h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-zinc-600 mb-1">
                  <span>Rooms / Shortlet Units</span>
                  <span className="text-amber-600 font-bold">{val1} units</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="60"
                  step="1"
                  value={val1}
                  onChange={(e) => setVal1(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-zinc-600 mb-1">
                  <span>Average Nightly Rate</span>
                  <span className="text-amber-600 font-bold">₦{val2.toLocaleString()} / night</span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="300000"
                  step="5000"
                  value={val2}
                  onChange={(e) => setVal2(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                />
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-4 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-zinc-500 font-mono uppercase block">Monthly OTA Fees Paid</span>
                <span className="text-base font-bold text-rose-600">₦{(otaCommissionLost / 1_000_000).toFixed(2)}M lost</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 font-mono uppercase block">Direct Revenue Kept</span>
                <span className="text-base font-bold text-emerald-600">100% of Booking</span>
              </div>
            </div>
          </div>
        );

      default:
        // Generic Pipeline Simulator
        const estPipeline = Math.round(val1 * 450);
        return (
          <div className="space-y-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-orange-600 flex items-center gap-1.5 font-bold">
              <Cpu className="w-4 h-4" /> Operational Leverage Simulator
            </h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-zinc-600 mb-1">
                  <span>Monthly Transactions / Records</span>
                  <span className="text-orange-600 font-bold">{val1.toLocaleString()} records</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="10000"
                  step="200"
                  value={val1}
                  onChange={(e) => setVal1(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                />
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-4 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-zinc-500 font-mono uppercase block">Estimated Efficiency Gain</span>
                <span className="text-base font-bold text-zinc-900">+4.8x velocity</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 font-mono uppercase block">Manual Errors Reduced</span>
                <span className="text-base font-bold text-emerald-600">99.8%</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 py-32 px-5 sm:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div
        className={`absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br ${product.theme.radialGlow} to-transparent blur-[140px] pointer-events-none`}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Back navigation & All Products link */}
        <div className="flex items-center justify-between mb-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 hover:text-orange-600 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All Solutions
          </Link>

          <span
            className={`text-xs font-mono font-semibold px-3 py-1 rounded-full border ${product.theme.badgeBg}`}
          >
            {product.category}
          </span>
        </div>

        {/* Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Target Niche: {product.targetIndustry}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 leading-[1.08]">
              {product.name}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-orange-600 leading-snug">
              {product.tagline}
            </p>

            <p className="text-base text-zinc-600 leading-relaxed max-w-2xl">
              {product.description}
            </p>

            {/* Quick CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href={`/contact?product=${encodeURIComponent(product.name)}`}
                className="btn-solid py-3 px-6 rounded-xl text-sm font-bold inline-flex items-center gap-2 shadow-lg shadow-orange-600/15"
              >
                <span>Deploy for Your Business</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {product.demoUrl && (
                <a
                  href={product.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost py-3 px-6 rounded-xl text-sm font-semibold inline-flex items-center gap-2 border border-orange-500/30 text-orange-600 hover:bg-orange-500/10"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Demo Portal</span>
                </a>
              )}

              {product.caseStudyUrl && (
                <Link
                  href={product.caseStudyUrl}
                  className="btn-ghost py-3 px-6 rounded-xl text-sm font-semibold inline-flex items-center gap-2 border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                >
                  <span>Read Client Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>

            {/* Timeline pill */}
            <div className="flex items-center gap-2 pt-2 text-xs font-mono text-zinc-500">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Implementation Timeline: <strong className="text-zinc-900 font-semibold">{product.timeline}</strong></span>
            </div>
          </div>

          {/* Interactive Calculator Box */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-zinc-50 border border-zinc-900/[0.08] shadow-sm">
            {renderInteractiveWidget()}
          </div>
        </div>

        {/* Technical Deliverables & Specifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          {/* Deliverables List */}
          <div className="lg:col-span-8 p-8 rounded-3xl bg-white border border-zinc-900/[0.08] shadow-xs space-y-6">
            <h3 className="text-xl font-bold text-zinc-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-orange-600" />
              <span>What Comes Packaged With {product.name}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-zinc-50 border border-zinc-900/[0.04]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-700 leading-relaxed font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Specs */}
          <div className="lg:col-span-4 p-8 rounded-3xl bg-zinc-900 text-white shadow-xl space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-orange-400 font-semibold">
              Performance Specs
            </div>
            <h3 className="text-xl font-bold">Engine Benchmarks</h3>

            <div className="space-y-4">
              {product.specs.map((spec, idx) => (
                <div key={idx} className="border-b border-zinc-800 pb-3">
                  <div className="text-xs font-mono text-zinc-400">{spec.label}</div>
                  <div className="text-lg font-bold text-white mt-0.5">{spec.value}</div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/2348060519424?text=${encodeURIComponent(
                  `Hi Thoram Group, I would like to get a quote and demo walkthrough for ${product.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-solid py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Other Turnkey Solutions Carousel / Grid */}
        <div className="border-t border-zinc-900/[0.08] pt-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-orange-600 font-bold">
                Complete Solution Suite
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mt-1">
                Explore Other Pre-Built Business Engines
              </h3>
            </div>
            <Link
              href="/products"
              className="text-xs font-mono text-orange-600 hover:underline flex items-center gap-1 font-semibold"
            >
              <span>View All Solutions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.values(productsDetailData)
              .filter((p) => p.id !== id)
              .slice(0, 3)
              .map((other) => (
                <Link
                  key={other.id}
                  href={`/products/${other.id}`}
                  className="group p-6 rounded-3xl bg-zinc-50 hover:bg-orange-500/[0.03] border border-zinc-900/[0.08] hover:border-orange-500/30 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span
                      className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${other.theme.badgeBg}`}
                    >
                      {other.targetIndustry}
                    </span>
                    <h4 className="text-lg font-bold text-zinc-900 group-hover:text-orange-600 transition-colors">
                      {other.name}
                    </h4>
                    <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">
                      {other.tagline}
                    </p>
                  </div>

                  <div className="pt-4 flex items-center gap-1 text-xs font-mono text-orange-600 font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Inspect Solution</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
