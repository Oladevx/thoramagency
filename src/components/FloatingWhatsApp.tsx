"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/lead";

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [dismissed] = useState(false);

  if (dismissed) return null;

  const whatsappHref = getWhatsAppUrl(
    "Hi Thoram Group, I saw your software systems and would like a scoped quote for my business."
  );

  return (
    <aside aria-label="WhatsApp quick chat" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2">
      {/* Expanded Quick Message Bubble */}
      {isOpen && (
        <div className="p-4 rounded-2xl bg-white border border-zinc-200 shadow-2xl max-w-xs space-y-3 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-zinc-900">Thoram Engineering</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat popup"
              className="text-zinc-400 hover:text-zinc-700 p-0.5 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-zinc-600 leading-relaxed">
            Need a custom quote, live demo, or have questions about a project? Chat with our lead engineer directly.
          </p>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open WhatsApp Chat</span>
          </a>
        </div>
      )}

      {/* Floating Action Button (compact by default so it never covers page text/forms; label reveals on hover/focus) */}
      <div className="group/wa relative flex items-center">
        {!isOpen && (
          <span className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 mr-2 rounded-full bg-white border border-zinc-200/90 shadow-md text-xs font-medium text-zinc-700 opacity-0 translate-x-2 group-hover/wa:opacity-100 group-hover/wa:translate-x-0 group-focus-within/wa:opacity-100 group-focus-within/wa:translate-x-0 transition-all duration-200 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Chat on WhatsApp</span>
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Chat on WhatsApp"
          aria-expanded={isOpen}
          className="w-12 h-12 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25 flex items-center justify-center transition-all hover:scale-105 active:scale-95 relative"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-orange-500 border-2 border-white" />
        </button>
      </div>
    </aside>
  );
}
