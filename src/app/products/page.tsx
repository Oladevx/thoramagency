"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  Layers,
  GraduationCap,
  Home,
  HeartPulse,
  Hotel,
  Smartphone,
  Cpu,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { productsDetailData, ProductItem } from "./[id]/ProductClient";

const filterTabs = [
  { id: "all", label: "All Turnkey Solutions" },
  { id: "education", label: "🎓 Schools & EdTech" },
  { id: "realestate", label: "🏠 Real Estate & PropTech" },
  { id: "healthcare", label: "🏥 Healthcare & Clinics" },
  { id: "hospitality", label: "🏨 Hotels & Short-Lets" },
  { id: "mobile", label: "📱 Mobile Apps" },
  { id: "b2b", label: "⚡ B2B & Automation" },
];

export default function ProductsCatalogPage() {
  const [activeTab, setActiveTab] = useState("all");

  const productsList = Object.values(productsDetailData);

  const filteredProducts = productsList.filter((p) => {
    if (activeTab === "all") return true;
    if (activeTab === "education") return p.id === "eduthoram-os";
    if (activeTab === "realestate") return p.id === "proptech-crm";
    if (activeTab === "healthcare") return p.id === "careflow-suite";
    if (activeTab === "hospitality") return p.id === "directstay-engine";
    if (activeTab === "mobile") return p.id === "manna-mobile";
    if (activeTab === "b2b")
      return [
        "growth-os",
        "ai-sales-engine",
        "conversion-lab",
        "brand-visibility",
        "automation-studio",
      ].includes(p.id);
    return true;
  });

  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-orange-500/20 pt-36 pb-24 px-5 sm:px-8 relative overflow-hidden">
      {/* Soft ambient tint */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-orange-500/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/[0.06] border border-orange-500/20 mb-6">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-xs font-mono font-medium text-orange-600 uppercase tracking-wider">
            Turnkey Software Systems &amp; Operating Engines
          </span>
        </div>

        {/* Hero Title & Subhead */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 max-w-4xl leading-[1.08] mb-6">
          Pre-built software engines,{" "}
          <span className="text-orange-600">deployed in 7 to 14 days.</span>
        </h1>

        <p className="text-lg text-zinc-600 max-w-2xl leading-relaxed mb-12">
          Don&apos;t spend 6 months in development cycles. We have engineered battle-tested business systems,
          custom portals, and mobile engines ready to be branded, configured, and launched for your organization.
        </p>

        {/* Live Demo Banner Bar */}
        <div className="p-5 sm:p-6 rounded-3xl bg-zinc-900 text-white shadow-xl mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 border border-zinc-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-orange-400">
              <Sparkles className="w-4 h-4" />
              <span>TEST-DRIVE OUR ACTIVE ENGINES</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Experience EduThoramOS &amp; ScaleWealth CRM in Action
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
              Inspect automated tuition fee receipts, 30-second report cards, and live property deal pipelines.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://eduthoramos.web.app"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid py-2.5 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
            >
              <span>Launch School Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <Link
              href="/case-studies#scalewealth-crm"
              className="btn-ghost py-2.5 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 text-zinc-200 border border-zinc-700 hover:bg-zinc-800"
            >
              <span>View PropCRM Tour</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-zinc-900/[0.06]">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-zinc-900 text-white shadow-sm"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="p-7 rounded-3xl bg-white border border-zinc-900/[0.08] hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${p.theme.badgeBg}`}
                  >
                    {p.targetIndustry}
                  </span>

                  <span className="text-[10px] font-mono text-zinc-500 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    <span>{p.timeline.replace("Ready to Deploy in ", "")}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-zinc-900 group-hover:text-orange-600 transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-xs font-semibold text-orange-600 mt-0.5">{p.category}</p>
                </div>

                <p className="text-xs text-zinc-600 leading-relaxed">{p.tagline}</p>

                {/* Key Deliverables Bullet Points */}
                <div className="pt-2 border-t border-zinc-100 space-y-2">
                  {p.deliverables.slice(0, 3).map((d, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-zinc-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-zinc-100 flex items-center justify-between gap-3">
                <Link
                  href={`/products/${p.id}`}
                  className="text-xs font-bold text-zinc-900 group-hover:text-orange-600 inline-flex items-center gap-1"
                >
                  <span>Explore Specs &amp; ROI</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                {p.demoUrl && (
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-mono text-orange-600 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Custom Agency Services Bridge */}
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-50 border border-zinc-900/[0.08] text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-orange-600">
            <Zap className="w-4 h-4" />
            <span>LOOKING FOR FULLY BESPOKE SOFTWARE?</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900">
            Need a system built completely from the ground up?
          </h3>

          <p className="text-sm text-zinc-600 leading-relaxed">
            If your operational workflow requires custom engineering beyond our pre-built engines, Thoram Group
            architects bespoke web platforms, Flutter mobile apps, and automated AI pipelines from scratch.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/services"
              className="btn-solid py-3 px-6 rounded-xl text-xs font-bold inline-flex items-center gap-2"
            >
              <span>Explore Custom Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <a
              href="https://wa.me/2348060519424?text=Hi%20Thoram%20Group%2C%20I%20have%20a%20custom%20software%20project%20I%20would%20like%20to%20discuss."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost py-3 px-6 rounded-xl text-xs font-bold inline-flex items-center gap-2 border border-zinc-300 text-zinc-800 hover:bg-zinc-200"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Discuss on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
