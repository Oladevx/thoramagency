"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  ShieldCheck,
  Clock,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/lead";

const packages = [
  {
    id: "turnkey-engine",
    badge: "Fastest Launch",
    badgeColor: "bg-orange-500/10 text-orange-700 border-orange-500/20",
    name: "Turnkey Business Engine",
    priceRange: "From ₦1.5M / $1,000",
    priceNote: "Fixed turnkey deployment · < ₦3M tier",
    subtitle: "Launch a battle-tested industry portal in 7 to 10 days.",
    idealFor: "Schools, Real Estate, Clinics, Hotels & Short-Lets",
    deliverables: [
      "Deployment of tested engine (EduThoramOS, PropCRM, CareFlow, or DirectStay)",
      "Custom branded styling, logos, domain & SSL certification",
      "Paystack / Stripe automated payment gateway & bank webhooks",
      "WhatsApp & SMS automated customer / parent alert gateway",
      "Multi-role staff permission controls & executive reporting",
      "Complete staff onboarding walkthrough & live handover",
    ],
    timeline: "7–10 Days",
    ctaText: "Scope Turnkey System",
    ctaLink: "/contact?package=turnkey",
    popular: true,
  },
  {
    id: "custom-platform",
    badge: "Bespoke Build",
    badgeColor: "bg-blue-500/10 text-blue-700 border-blue-500/20",
    name: "Bespoke Web & Portal Build",
    priceRange: "From ₦3M / $2,000",
    priceNote: "Milestone-based · ₦3M – ₦10M tier",
    subtitle: "Custom-architected software tailored to your exact workflow.",
    idealFor: "Corporate Brands, FinTech, B2B Services & E-Commerce",
    deliverables: [
      "Custom Next.js & TypeScript web application with sub-second speed",
      "Bespoke database schema (PostgreSQL) tailored to your operations",
      "Interactive client login, self-service portals & document generation",
      "Seamless integration with your existing CRM & communications stack",
      "High-converting visual design, responsive mobile UX & SEO architecture",
      "100% Client Source Code, IP & repository ownership handover",
    ],
    timeline: "10–14 Days",
    ctaText: "Scope Custom Platform",
    ctaLink: "/contact?package=custom-web",
    popular: false,
  },
  {
    id: "mobile-ai",
    badge: "Mobile & AI",
    badgeColor: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
    name: "Mobile App & AI Automation",
    priceRange: "From ₦6M / $4,000",
    priceNote: "Full iOS, Android & AI · ₦6M+ tier",
    subtitle: "Native iOS & Android app + 24/7 AI conversational agent.",
    idealFor: "Ministries, Consumer Brands, Booking Engines & Logistics",
    deliverables: [
      "Native Flutter cross-platform iOS & Android mobile application",
      "Offline-first local database caching & background media player",
      "Targeted push notification gateway & biometrics authentication",
      "24/7 AI WhatsApp customer reception agent for instant replies",
      "Complete handling of Apple App Store & Google Play publishing",
      "Dedicated monitoring & SLA technical support coverage",
    ],
    timeline: "14–21 Days",
    ctaText: "Build Mobile & AI App",
    ctaLink: "/contact?package=mobile-ai",
    popular: false,
  },
];

export default function PackagesSection() {
  return (
    <section className="py-24 px-5 sm:px-8 bg-zinc-50 border-t border-zinc-200/80 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-orange-500/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TRANSPARENT CLIENT ENGAGEMENT MODELS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 leading-tight mb-5">
            How we partner with your business.
          </h2>

          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
            Whether you need an industry-tested system launched next week or a bespoke software architecture built from scratch, our engagement scopes are fixed, transparent, and guarantee 100% IP ownership.
          </p>
        </div>

        {/* 3 Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all relative ${
                pkg.popular
                  ? "bg-white border-2 border-orange-600 shadow-xl shadow-orange-600/10"
                  : "bg-white border border-zinc-200/80 hover:border-zinc-400 shadow-sm"
              }`}
            >
              {/* Popular Tag */}
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-orange-600 text-white text-[11px] font-mono font-bold px-3.5 py-1 rounded-full shadow-md">
                  MOST POPULAR FOR FAST LAUNCH
                </div>
              )}

              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${pkg.badgeColor}`}
                  >
                    {pkg.badge}
                  </span>

                  <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1 font-medium whitespace-nowrap">
                    <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{pkg.timeline}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-zinc-900">{pkg.name}</h3>
                  <p className="text-xs text-orange-600 font-semibold mt-1">
                    Ideal For: {pkg.idealFor}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/70">
                  <div className="text-xl font-bold text-zinc-900 font-mono tracking-tight">
                    {pkg.priceRange}
                  </div>
                  <div className="text-[11px] text-zinc-500 font-mono mt-0.5">
                    {pkg.priceNote}
                  </div>
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed">{pkg.subtitle}</p>

                {/* Deliverables Checklist */}
                <div className="space-y-3 pt-3 border-t border-zinc-100">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
                    What&apos;s Included:
                  </div>
                  {pkg.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700 leading-relaxed font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-8 mt-8 border-t border-zinc-100 space-y-3">
                <Link
                  href={pkg.ctaLink}
                  className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    pkg.popular
                      ? "btn-solid shadow-md shadow-orange-600/20"
                      : "bg-zinc-900 hover:bg-orange-600 text-white"
                  }`}
                >
                  <span>{pkg.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={getWhatsAppUrl(
                    `Hi Thoram Group, I would like to get a scoped quote for the ${pkg.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl text-[11px] font-mono text-zinc-600 hover:text-zinc-900 border border-zinc-200 hover:border-zinc-300 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Ask a Question on WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-zinc-900">
                100% Source Code &amp; Intellectual Property Ownership
              </h4>
              <p className="text-xs text-zinc-500">
                You own your git repository, deployment keys, and customer database. Zero agency lock-in.
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2 text-xs font-mono text-emerald-700 font-semibold bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Accepting 3 New Client Projects This Month</span>
          </div>
        </div>
      </div>
    </section>
  );
}
