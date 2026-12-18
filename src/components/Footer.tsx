"use client";

import Link from "next/link";
import { MessageCircle, Mail, Github, Globe } from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from "@/lib/lead";

export default function Footer() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const support = [
    { label: "Resources", href: "/resources" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ];

  return (
    <footer className="border-t border-zinc-900/[0.08] bg-zinc-50/60 py-14 pb-24 sm:pb-14 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-900/[0.06]">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <img
                src="/icon.png"
                alt="Thoram Group Logo"
                className="w-8 h-8 object-contain rounded-lg group-hover:scale-105 transition-transform"
              />
              <span className="font-bold text-lg text-zinc-900 group-hover:text-orange-600 transition-colors">
                Thoram Group
              </span>
            </Link>

            <p className="text-sm text-zinc-500 max-w-sm leading-relaxed">
              A product studio and technology consulting firm partnering with ambitious teams to design, engineer, and scale digital platforms.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://github.com/Oladevx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Thoram Group on GitHub"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs font-mono text-zinc-600 hover:text-zinc-900 hover:border-zinc-300 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://x.com/oladevvx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Thoram Group on X"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs font-mono text-zinc-600 hover:text-zinc-900 hover:border-zinc-300 transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>X / @oladevvx</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-900 font-semibold">
              Quick Links
            </div>
            <ul className="space-y-2 text-sm text-zinc-500">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-orange-600 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-900 font-semibold">
              Support
            </div>
            <ul className="space-y-2 text-sm text-zinc-500">
              {support.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-orange-600 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-900 font-semibold">
              Contact
            </div>
            <ul className="space-y-2.5 text-sm text-zinc-500">
              <li>
                <a
                  href={getWhatsAppUrl("Hello Thoram Group,")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-emerald-700 hover:text-emerald-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@thoramgroup.com"
                  className="flex items-center gap-1.5 hover:text-zinc-900 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>hello@thoramgroup.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} Thoram Group. All rights reserved.</div>
          <div>Lagos, Nigeria · Working Globally</div>
        </div>
      </div>
    </footer>
  );
}
