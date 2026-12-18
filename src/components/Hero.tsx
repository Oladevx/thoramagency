"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Laptop,
  Smartphone,
  CheckCircle2,
  Zap,
} from "lucide-react";
import Link from "next/link";

import { getWhatsAppUrl } from "@/lib/lead";

const stats = [
  {
    index: "01 · OWNERSHIP",
    value: "100%",
    label: "Client ownership (Source code, IP & design handover)",
  },
  {
    index: "02 · SCALE",
    value: "15,000+",
    label: "Active users on shipped platforms",
  },
  {
    index: "03 · VELOCITY",
    value: "3.8x",
    label: "Lead inquiry lift on active client portals",
  },
  {
    index: "04 · SLA SPEED",
    value: "24h",
    label: "Guaranteed scoped proposal turnaround",
  },
];

const softwarePreviews = [
  {
    id: "eduthoram",
    label: "🎓 EduThoramOS",
    badge: "12,000+ Students Managed",
    category: "Institutional School Management",
    headline: "Automated Paystack Tuition & 30-Second Continuous Assessment Report Cards",
    image: "/case-studies/eduthoram-dashboard.png",
    demoUrl: "https://eduthoramos.web.app",
    demoText: "Launch Live Demo Portal",
    productLink: "/products/eduthoram-os",
    features: ["Paystack Tuition Auto-Reconcile", "Instant WhatsApp Parent Alerts", "Anti-Forgery QR Verification"],
  },
  {
    id: "scalewealth",
    label: "🏠 ScaleWealth CRM",
    badge: "₦800M+ Pipeline Tracked",
    category: "PropTech & Brokerage Operations",
    headline: "Multi-Stage Deal Pipeline, Google Places Sourcing & Inspection Dispatch",
    image: "/case-studies/scalewealth-dashboard.png",
    demoUrl: "/case-studies#scalewealth-crm",
    demoText: "Inspect Deal Pipeline Tour",
    productLink: "/products/proptech-crm",
    features: ["2-Second WhatsApp Routing", "Inspection Booking Calendar", "Agent Commission Leaderboards"],
  },
  {
    id: "manna",
    label: "📱 Manna Mobile",
    badge: "15,000+ Study Sessions",
    category: "Flutter iOS & Android Mobile App",
    headline: "Native Mobile Experience with Offline Audio Sermons & Daily Devotionals",
    image: "/case-studies/manna-home.png",
    demoUrl: "/case-studies#manna-bible",
    demoText: "View Mobile Architecture",
    productLink: "/products/manna-mobile",
    features: ["100% Offline Audio Player", "Integrated Paystack Giving", "Daily Morning Push Notifications"],
  },
  {
    id: "dwealth",
    label: "✈️ D-Wealth CRM",
    badge: "500+ Applications Processed",
    category: "Education & Travel Agency CRM",
    headline: "Counselor Pipeline Command & Visa Application Milestone Tracker",
    image: "/case-studies/dwealth-dashboard.png",
    demoUrl: "https://dgncrm.com",
    demoText: "Launch Live CRM Demo",
    productLink: "/products/admissions-crm",
    features: ["Document Expiry Reminders", "Counselor Task Round-Robin", "Real-Time Application Status"],
  },
];

const clients = [
  { name: "EduThoram", category: "School Portal" },
  { name: "Manna Bible", category: "Mobile App" },
  { name: "Nissie Shelters", category: "Real Estate CRM" },
  { name: "Scale Wealth", category: "PropTech CRM" },
  { name: "DWealth Global", category: "Admissions CRM" },
];

export default function Hero() {
  const [activePreview, setActivePreview] = useState(softwarePreviews[0]);

  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden">
      {/* Soft ambient tint */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-orange-500/[0.06] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Top Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/[0.06] border border-orange-500/20 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-xs font-mono font-medium text-orange-600 uppercase tracking-wider">
            Product Engineering &amp; Technology Studio
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-900 max-w-4xl leading-[1.06] mb-6"
        >
          We build the software that{" "}
          <span className="text-orange-600">moves businesses forward.</span>
        </motion.h1>

        {/* Subhead Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-zinc-600 max-w-2xl leading-relaxed mb-8"
        >
          From operational business systems and turnkey industry portals to mobile applications and AI automation,
          Thoram Group designs, builds, and scales high-performance software for organizations ready to move faster.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-14"
        >
          <Link
            href="/contact"
            className="btn-solid text-sm font-bold py-3.5 px-6 flex items-center justify-center gap-2 group shadow-lg shadow-orange-600/15"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/products"
            className="btn-ghost text-sm font-semibold py-3.5 px-6 flex items-center justify-center gap-2 border border-orange-500/30 text-orange-600 hover:bg-orange-500/10"
          >
            <span>Explore Turnkey Systems</span>
            <Sparkles className="w-4 h-4" />
          </Link>

          <a
            href={getWhatsAppUrl("Hi Thoram Group, I would like to discuss a project for my business.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-sm font-semibold py-3.5 px-5 flex items-center justify-center gap-2 text-zinc-700 hover:bg-zinc-100"
          >
            <span>Direct WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* ─── INTERACTIVE LIVE SOFTWARE PREVIEW SHOWCASE ─── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mb-16 rounded-3xl bg-white border border-zinc-900/[0.08] shadow-xl overflow-hidden"
        >
          {/* Top Window Control Bar & Tab Switcher */}
          <div className="bg-zinc-100/90 border-b border-zinc-200/80 px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* macOS Chrome Dots + Title */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-400 border border-rose-500/40" />
                <span className="w-3 h-3 rounded-full bg-amber-400 border border-amber-500/40" />
                <span className="w-3 h-3 rounded-full bg-emerald-400 border border-emerald-500/40" />
              </div>
              <span className="text-xs font-mono text-zinc-500 font-medium whitespace-nowrap">
                Live Software Architecture View
              </span>
            </div>

            {/* Tab Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {softwarePreviews.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setActivePreview(p)}
                  className={`text-xs font-mono font-semibold px-3 py-1.5 rounded-lg transition-all whitespace-nowrap shrink-0 ${
                    activePreview.id === p.id
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "bg-white text-zinc-600 hover:bg-zinc-200/80 border border-zinc-200"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Preview Body */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-b from-white to-zinc-50/50">
            {/* Details Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{activePreview.badge}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-tight">
                {activePreview.headline}
              </h3>

              <div className="space-y-2 pt-2">
                {activePreview.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-medium text-zinc-700">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                {activePreview.demoUrl.startsWith("http") ? (
                  <a
                    href={activePreview.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid py-2.5 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shadow-md shadow-orange-600/15"
                  >
                    <span>{activePreview.demoText}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    href={activePreview.demoUrl}
                    className="btn-solid py-2.5 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shadow-md shadow-orange-600/15"
                  >
                    <span>{activePreview.demoText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}

                <Link
                  href={activePreview.productLink}
                  className="text-xs font-mono text-zinc-600 hover:text-orange-600 font-semibold inline-flex items-center gap-1 hover:underline"
                >
                  <span>View System Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Screenshot Mockup Display */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-zinc-200/90 shadow-lg bg-zinc-900 group relative">
                <img
                  src={activePreview.image}
                  alt={activePreview.headline}
                  className="w-full h-auto object-cover max-h-[420px] transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Elevated Editorial Proof Panel */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="p-8 sm:p-10 rounded-3xl bg-[#F8F8F6] border border-zinc-200/80 shadow-sm space-y-8"
        >
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-zinc-200/70">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-700">
                Built to work. Built for you.
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
              <span>Zero Vendor Lock-in · 100% Client Ownership</span>
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.index}
                className="p-6 rounded-2xl bg-white border border-zinc-200/70 shadow-xs flex flex-col justify-between"
              >
                <div className="text-[11px] font-mono text-zinc-400 font-semibold tracking-wider mb-3">
                  {stat.index}
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-zinc-900 font-mono tracking-tight mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs text-zinc-500 leading-relaxed">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Client Badges Row */}
          <div className="pt-6 border-t border-zinc-200/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold shrink-0">
              Selected Systems Built For:
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {clients.map((client) => (
                <div
                  key={client.name}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-800 font-medium shadow-2xs hover:border-orange-500/50 transition-colors"
                >
                  <span className="font-semibold text-zinc-900">{client.name}</span>
                  <span className="text-[10px] font-mono text-zinc-400 px-1.5 py-0.5 rounded bg-zinc-100">
                    {client.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
