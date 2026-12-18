"use client";

import { useState } from "react";
import { MessageCircle, Mail, Send, CheckCircle2, ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { submitLeadAndDispatch, getWhatsAppUrl, WHATSAPP_DISPLAY } from "@/lib/lead";

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: "Business Systems & Custom Software",
    budget: "₦3M - ₦10M ($2k - $6k)",
    timeline: "1 - 2 Months",
    message: "",
  });

  const update = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await submitLeadAndDispatch({
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      interest: form.interest,
      budget: form.budget,
      timeline: form.timeline,
      message: form.message,
      source: "Homepage Contact Section",
    });
    setIsSubmitting(false);
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="section-pad border-t border-zinc-900/[0.06] bg-zinc-50/60">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="pill-badge">Start a Project</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight">
              Have a product <span className="text-orange-600">worth building?</span>
            </h2>
            <p className="text-base text-zinc-500 leading-relaxed">
              Tell us what you're trying to build, fix or automate. We'll assess the problem, tell you what it will take, what it should cost, and whether Thoram is the right team to do it.
            </p>

            <div className="pt-4 space-y-3">
              {/* WhatsApp Direct */}
              <a
                href={getWhatsAppUrl("Hello Thoram Group, I have a project I would like to discuss.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-4 rounded-xl bg-white border border-zinc-900/[0.08] hover:border-emerald-600/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-600/10 border border-emerald-600/20 flex items-center justify-center text-emerald-700">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">Chat on WhatsApp</div>
                    <div className="text-xs text-zinc-500">{WHATSAPP_DISPLAY} (Direct Lead)</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
              </a>

              {/* Email Direct */}
              <a
                href="mailto:hello@thoramgroup.com"
                className="w-full flex items-center justify-between p-4 rounded-xl bg-white border border-zinc-900/[0.08] hover:border-orange-600/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-orange-600/10 border border-orange-600/20 flex items-center justify-center text-orange-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">Direct Email</div>
                    <div className="text-xs text-zinc-500">hello@thoramgroup.com</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
              </a>
            </div>

            {/* SLA Badges */}
            <div className="pt-6 border-t border-zinc-900/[0.06] space-y-3 text-xs text-zinc-500 font-mono">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-600" />
                <span>Guaranteed 24-hour turnaround on all project inquiries.</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Client IP & Source Code Transfer upon completion.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Intake Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-white border border-zinc-900/[0.08]">
            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-600/10 border border-emerald-600/20 text-emerald-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900">Project Brief Logged & Received</h3>
                <p className="text-sm text-zinc-500 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. Your brief is registered in our pipeline, and our engineering director will contact you within 24 hours with an actionable roadmap.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={getWhatsAppUrl("Hello Thoram Group, I just submitted a project inquiry.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600/10 border border-emerald-600/20 text-emerald-700 text-xs font-semibold hover:bg-emerald-600/20 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Follow up instantly on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        company: "",
                        interest: "Business Systems & Custom Software",
                        budget: "₦3M - ₦10M ($2k - $6k)",
                        timeline: "1 - 2 Months",
                        message: "",
                      });
                    }}
                    className="text-xs font-mono text-zinc-500 hover:text-zinc-800 transition-colors"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="home-contact-name" className="block text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2 font-mono">
                      Your Name *
                    </label>
                    <input
                      id="home-contact-name"
                      name="name"
                      required
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="e.g. Alex Oladimeji"
                      className="w-full bg-zinc-50 border border-zinc-900/[0.08] focus:border-orange-600 focus:bg-white rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-contact-email" className="block text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2 font-mono">
                      Work Email *
                    </label>
                    <input
                      id="home-contact-email"
                      name="email"
                      required
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      placeholder="alex@company.com"
                      className="w-full bg-zinc-50 border border-zinc-900/[0.08] focus:border-orange-600 focus:bg-white rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="home-contact-phone" className="block text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2 font-mono">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="home-contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      placeholder="+234 800 000 0000"
                      className="w-full bg-zinc-50 border border-zinc-900/[0.08] focus:border-orange-600 focus:bg-white rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-contact-company" className="block text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2 font-mono">
                      Company / Organization
                    </label>
                    <input
                      id="home-contact-company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={update("company")}
                      placeholder="e.g. Acme Health"
                      className="w-full bg-zinc-50 border border-zinc-900/[0.08] focus:border-orange-600 focus:bg-white rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="home-contact-interest" className="block text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2 font-mono">
                      Primary Focus
                    </label>
                    <select
                      id="home-contact-interest"
                      name="interest"
                      value={form.interest}
                      onChange={update("interest")}
                      className="w-full h-11 bg-zinc-50 border border-zinc-900/[0.08] focus:border-orange-600 focus:bg-white rounded-xl px-3 text-xs text-zinc-900 focus:outline-none transition-colors truncate"
                    >
                      <option value="Business Systems & Custom Software">Business Systems</option>
                      <option value="Customer Platforms & SaaS">Platforms &amp; SaaS</option>
                      <option value="Mobile App Development">Mobile Apps</option>
                      <option value="Automation & AI Workflows">Automation &amp; AI</option>
                      <option value="Product Strategy & Architecture">Product Strategy</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="home-contact-budget" className="block text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2 font-mono">
                      Budget
                    </label>
                    <select
                      id="home-contact-budget"
                      name="budget"
                      value={form.budget}
                      onChange={update("budget")}
                      className="w-full h-11 bg-zinc-50 border border-zinc-900/[0.08] focus:border-orange-600 focus:bg-white rounded-xl px-3 text-xs text-zinc-900 focus:outline-none transition-colors truncate"
                    >
                      <option value="< ₦3M (< $2k)">&lt; ₦3M (&lt; $2k)</option>
                      <option value="₦3M - ₦10M ($2k - $6k)">₦3M - ₦10M ($2k - $6k)</option>
                      <option value="₦10M - ₦30M ($6k - $20k)">₦10M - ₦30M ($6k - $20k)</option>
                      <option value="₦30M+ ($20k+ Enterprise)">₦30M+ ($20k+ Enterprise)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="home-contact-timeline" className="block text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2 font-mono">
                      Timeline
                    </label>
                    <select
                      id="home-contact-timeline"
                      name="timeline"
                      value={form.timeline}
                      onChange={update("timeline")}
                      className="w-full h-11 bg-zinc-50 border border-zinc-900/[0.08] focus:border-orange-600 focus:bg-white rounded-xl px-3 text-xs text-zinc-900 focus:outline-none transition-colors truncate"
                    >
                      <option value="Immediate (< 2 weeks)">Immediate (&lt; 2 wks)</option>
                      <option value="1 - 2 Months">1 - 2 Months</option>
                      <option value="3 - 6 Months">3 - 6 Months</option>
                      <option value="Flexible / Planning">Flexible</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="home-contact-message" className="block text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2 font-mono">
                    Requirements &amp; Bottlenecks *
                  </label>
                  <textarea
                    id="home-contact-message"
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Describe the operational bottleneck, product vision, or technical requirements..."
                    className="w-full bg-zinc-50 border border-zinc-900/[0.08] focus:border-orange-600 focus:bg-white rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-solid text-sm py-4 font-bold shadow-md shadow-orange-600/10"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>{isSubmitting ? "Logging Brief..." : "Submit Project Brief"}</span>
                    <Send className="w-4 h-4" />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
