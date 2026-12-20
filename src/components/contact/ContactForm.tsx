"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  buildLeadWhatsAppHref,
  mailtoFallback,
  submitLeadAndDispatch,
  type LeadPayload,
  type LeadSubmitResult,
} from "@/lib/lead";
import { siteConfig, whatsappHref } from "@/data/site";
import { getProduct } from "@/data/products";
import { resolveService } from "@/data/services";
import { packages, projectInterests, budgetRanges, timelineOptions } from "@/data/site";
import { cn } from "@/lib/utils";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}

type FieldName = keyof FormValues;

type FormErrors = Partial<Record<FieldName, string>>;

type Outcome =
  | { kind: "received"; payload: LeadPayload; leadId?: string }
  | { kind: "unconfirmed"; payload: LeadPayload; leadId?: string }
  | { kind: "failed"; payload: LeadPayload };

interface QueryContext {
  label: string;
  title: string;
  interest?: string;
}

const emptyValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
};

const fieldOrder: FieldName[] = [
  "name",
  "email",
  "phone",
  "company",
  "projectType",
  "budget",
  "timeline",
  "message",
];

const productInterest: Record<string, string> = {
  "eduthoram-os": "Business systems & internal software",
  "proptech-crm": "Business systems & internal software",
  "manna-mobile": "Mobile app",
  "careflow-suite": "Business systems & internal software",
  "directstay-engine": "Customer platforms & SaaS",
  "growth-os": "AI & automation",
  "ai-sales-engine": "AI & automation",
  "conversion-lab": "Customer platforms & SaaS",
  "brand-visibility": "Customer platforms & SaaS",
  "automation-studio": "AI & automation",
};

const packageInterest: Record<string, string> = {
  "turnkey-engine": "Business systems & internal software",
  "custom-web": "Customer platforms & SaaS",
  "mobile-ai": "Mobile app",
};

function resolveQueryContext(params: URLSearchParams): QueryContext | null {
  const packageId = params.get("package");
  if (packageId) {
    const pkg = packages.find((item) => item.id === packageId);
    if (pkg) {
      return {
        label: "Package",
        title: `${pkg.name} (${pkg.timeline})`,
        interest: packageInterest[pkg.id],
      };
    }
  }

  const productId = params.get("product");
  if (productId) {
    const product = getProduct(productId);
    if (product) {
      return {
        label: "Product",
        title: `${product.name} — ${product.category}`,
        interest: productInterest[product.id],
      };
    }
  }

  const serviceId = params.get("service");
  if (serviceId) {
    const service = resolveService(serviceId);
    if (service) {
      return {
        label: "Service",
        title: service.navLabel,
        interest: service.enquiryLabel,
      };
    }
  }

  return null;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address, for example name@company.com.";
  }
  if (values.phone.trim() && values.phone.replace(/[^0-9]/g, "").length < 7) {
    errors.phone = "Enter a full phone number, or leave this field blank.";
  }
  if (!values.projectType) {
    errors.projectType = "Choose the type of project closest to your needs.";
  }
  if (!values.message.trim()) {
    errors.message = "Tell us briefly what you would like to build or improve.";
  } else if (values.message.trim().length < 20) {
    errors.message = "Please add a little more detail (at least 20 characters).";
  }
  return errors;
}

const inputBase =
  "block w-full min-h-12 rounded-xl border bg-white px-4 py-3 text-base text-content placeholder:text-content-muted/75 transition-[border-color,box-shadow] duration-200 ease-smooth focus:outline-none focus:ring-2 focus:ring-brand/20";
const inputIdle = "border-line-strong focus:border-brand";
const inputError = "border-danger focus:border-danger focus:ring-danger/15";

export function ContactForm() {
  const searchParams = useSearchParams();
  const context = useMemo(
    () => resolveQueryContext(new URLSearchParams(searchParams.toString())),
    [searchParams]
  );

  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [contextNotice, setContextNotice] = useState(false);
  const submittingRef = useRef(false);
  const typeEditedRef = useRef(false);
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const outcomeHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const formTopRef = useRef<HTMLDivElement | null>(null);
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  /* Preselect project type from ?package=, ?product= or ?service= */
  useEffect(() => {
    if (contextNotice) return;
    if (context?.interest && !typeEditedRef.current) {
      setValues((prev) =>
        prev.projectType === context.interest
          ? prev
          : { ...prev, projectType: context.interest as string }
      );
      setContextNotice(true);
    }
  }, [context, contextNotice]);

  /* Move focus to the confirmation or failure message after submission. */
  useEffect(() => {
    if (outcome) {
      if (outcome.kind === "failed") {
        summaryRef.current?.focus();
      } else {
        outcomeHeadingRef.current?.focus();
      }
    }
  }, [outcome]);

  const isSubmitting = status === "submitting";

  const setField = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === "projectType") {
      typeEditedRef.current = true;
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const onBlur = (field: FieldName) => {
    const fieldErrors = validate(values);
    setErrors((prev) => {
      const next = { ...prev };
      if (fieldErrors[field]) {
        next[field] = fieldErrors[field];
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const buildPayload = (v: FormValues): LeadPayload => {
    const contextLine = context
      ? `Enquiry context: ${context.label} — ${context.title}`
      : "";
    const message = contextLine
      ? `${contextLine}\n\n${v.message.trim()}`
      : v.message.trim();
    return {
      name: v.name.trim(),
      email: v.email.trim(),
      phone: v.phone.trim() || undefined,
      company: v.company.trim() || undefined,
      interest: v.projectType,
      budget: v.budget || undefined,
      timeline: v.timeline || undefined,
      message,
      source: context
        ? `Contact Page — ${context.label}: ${context.title}`
        : "Contact Page Brief",
    };
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
      if (firstInvalid) {
        const el = document.getElementById(`${baseId}-${firstInvalid}`);
        if (el instanceof HTMLElement) el.focus();
      }
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setOutcome(null);

    const payload = buildPayload(values);

    let result: LeadSubmitResult;
    try {
      result = await submitLeadAndDispatch(payload, false);
    } catch (error) {
      result = {
        ok: false,
        synced: false,
        error: error instanceof Error ? error.message : "Submission failed",
      };
    }

    submittingRef.current = false;
    setStatus("idle");

    if (result.ok && result.synced) {
      setOutcome({ kind: "received", payload, leadId: result.leadId });
    } else if (result.ok) {
      setOutcome({ kind: "unconfirmed", payload, leadId: result.leadId });
    } else {
      setOutcome({ kind: "failed", payload });
    }
  };

  const resetForAnother = () => {
    setOutcome(null);
    setValues(emptyValues);
    setErrors({});
    typeEditedRef.current = false;
    setContextNotice(false);
    if (context?.interest) {
      setValues((prev) => ({ ...prev, projectType: context.interest as string }));
      setContextNotice(true);
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(`${baseId}-name`);
      if (el instanceof HTMLElement) el.focus();
    });
  };

  const describedBy = (field: FieldName, hasHint = false) =>
    [
      hasHint ? `${baseId}-${field}-hint` : null,
      errors[field] ? `${baseId}-${field}-error` : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const fieldError = (field: FieldName) =>
    errors[field] ? (
      <p
        id={`${baseId}-${field}-error`}
        className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger"
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{errors[field]}</span>
      </p>
    ) : null;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12">
      {/* Form column */}
      <div ref={formTopRef} className="min-w-0">
        {outcome ? (
          <div
            className={cn(
              "rounded-2xl border bg-white p-6 sm:p-8",
              outcome.kind === "received"
                ? "border-success/25"
                : outcome.kind === "unconfirmed"
                ? "border-accent/40"
                : "border-danger/30"
            )}
            aria-live="polite"
          >
            {outcome.kind === "received" && (
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2
                  ref={outcomeHeadingRef}
                  tabIndex={-1}
                  className="type-h3 mt-5 text-content outline-none"
                >
                  Enquiry received. Thank you.
                </h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
                  Your brief has been saved to our CRM and sent to the Thoram
                  Group team. A senior partner will review it and reply with
                  next steps. Our target is a scoped written proposal within 48
                  hours of discovery.
                </p>
                {outcome.leadId && (
                  <p className="mt-3 text-sm text-content-muted">
                    Reference:{" "}
                    <span className="font-mono font-medium text-content">
                      {outcome.leadId}
                    </span>
                  </p>
                )}
                <div className="mt-6 rounded-xl border border-line bg-surface-secondary p-4">
                  <p className="text-sm font-medium text-content">
                    Want to talk it through sooner?
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-content-secondary">
                    Send the same details to us on WhatsApp or by email — the
                    message is pre-filled, so you do not need to type it again.
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Button
                      href={buildLeadWhatsAppHref(outcome.payload)}
                      external
                      variant="primary"
                      size="md"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Continue on WhatsApp</span>
                    </Button>
                    <Button
                      href={mailtoFallback(outcome.payload)}
                      external
                      variant="outline"
                      size="md"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email a copy</span>
                    </Button>
                  </div>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={resetForAnother}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Submit another enquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {outcome.kind === "unconfirmed" && (
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                  <AlertCircle className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2
                  ref={outcomeHeadingRef}
                  tabIndex={-1}
                  className="type-h3 mt-5 text-content outline-none"
                >
                  Your brief is saved, but delivery is not confirmed yet.
                </h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
                  We saved your enquiry in this browser, but we could not
                  confirm that it reached our servers. To make sure it reaches
                  our team straight away, continue on WhatsApp or send it by
                  email — your answers are already filled in.
                </p>
                {outcome.leadId && (
                  <p className="mt-3 text-sm text-content-muted">
                    Local reference:{" "}
                    <span className="font-mono font-medium text-content">
                      {outcome.leadId}
                    </span>
                  </p>
                )}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button
                    href={buildLeadWhatsAppHref(outcome.payload)}
                    external
                    variant="primary"
                    size="lg"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Send on WhatsApp</span>
                  </Button>
                  <Button
                    href={mailtoFallback(outcome.payload)}
                    external
                    variant="outline"
                    size="lg"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send by email</span>
                  </Button>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={resetForAnother}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Start another enquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {outcome.kind === "failed" && (
              <div
                ref={summaryRef}
                tabIndex={-1}
                role="alert"
                className="outline-none"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FEE2E2] text-danger">
                  <AlertCircle className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="type-h3 mt-5 text-content">
                  We could not save your enquiry.
                </h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
                  Nothing was sent, and your answers are still saved. Try
                  submitting again, or send your brief directly using one of
                  the options below.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setOutcome(null)}
                  >
                    Try again
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    href={buildLeadWhatsAppHref(outcome.payload)}
                    external
                    variant="outline"
                    size="lg"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-success" />
                    <span>Send on WhatsApp</span>
                  </Button>
                  <Button
                    href={mailtoFallback(outcome.payload)}
                    external
                    variant="outline"
                    size="lg"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send by email</span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            aria-busy={isSubmitting}
            aria-labelledby={`${baseId}-form-heading`}
            className="rounded-2xl border border-line bg-white p-6 shadow-soft-sm sm:p-8"
          >
            <h2 id={`${baseId}-form-heading`} className="text-xl font-semibold tracking-[-0.015em] text-content">
              Project enquiry form
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-content-secondary">
              Fields marked <span className="font-semibold text-content">*</span>{" "}
              are required. Everything else helps us prepare a sharper
              proposal.
            </p>

            {context && (
              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-brand/15 bg-brand-soft px-4 py-3 text-sm text-content">
                <span className="font-semibold text-brand-dark">
                  Enquiring about {context.label.toLowerCase()}:
                </span>
                <span className="font-medium">{context.title}</span>
              </div>
            )}

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label
                  htmlFor={`${baseId}-name`}
                  className="mb-1.5 block text-sm font-semibold text-content"
                >
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  id={`${baseId}-name`}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={values.name}
                  onChange={(event) => setField("name", event.target.value)}
                  onBlur={() => onBlur("name")}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={describedBy("name")}
                  placeholder="e.g. Adaeze Okafor"
                  className={cn(inputBase, errors.name ? inputError : inputIdle)}
                />
                {fieldError("name")}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor={`${baseId}-email`}
                  className="mb-1.5 block text-sm font-semibold text-content"
                >
                  Work email <span aria-hidden="true">*</span>
                </label>
                <input
                  id={`${baseId}-email`}
                  name="email"
                  type="email"
                  required
                  inputMode="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(event) => setField("email", event.target.value)}
                  onBlur={() => onBlur("email")}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={describedBy("email")}
                  placeholder="name@company.com"
                  className={cn(inputBase, errors.email ? inputError : inputIdle)}
                />
                {fieldError("email")}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor={`${baseId}-phone`}
                  className="mb-1.5 block text-sm font-semibold text-content"
                >
                  Phone or WhatsApp{" "}
                  <span className="font-normal text-content-muted">(optional)</span>
                </label>
                <input
                  id={`${baseId}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(event) => setField("phone", event.target.value)}
                  onBlur={() => onBlur("phone")}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={describedBy("phone")}
                  placeholder="+234 800 000 0000"
                  className={cn(inputBase, errors.phone ? inputError : inputIdle)}
                />
                {fieldError("phone")}
              </div>

              {/* Company */}
              <div>
                <label
                  htmlFor={`${baseId}-company`}
                  className="mb-1.5 block text-sm font-semibold text-content"
                >
                  Organisation{" "}
                  <span className="font-normal text-content-muted">(optional)</span>
                </label>
                <input
                  id={`${baseId}-company`}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={values.company}
                  onChange={(event) => setField("company", event.target.value)}
                  aria-describedby={describedBy("company")}
                  placeholder="e.g. Bright Future Academy"
                  className={cn(inputBase, inputIdle)}
                />
              </div>

              {/* Project type */}
              <div className="sm:col-span-2">
                <label
                  htmlFor={`${baseId}-projectType`}
                  className="mb-1.5 block text-sm font-semibold text-content"
                >
                  What do you need help with? <span aria-hidden="true">*</span>
                </label>
                <select
                  id={`${baseId}-projectType`}
                  name="projectType"
                  required
                  value={values.projectType}
                  onChange={(event) => setField("projectType", event.target.value)}
                  onBlur={() => onBlur("projectType")}
                  aria-invalid={errors.projectType ? true : undefined}
                  aria-describedby={describedBy("projectType")}
                  className={cn(
                    inputBase,
                    "appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10",
                    errors.projectType ? inputError : inputIdle
                  )}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%234B5563' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                  }}
                >
                  <option value="">Select a project type</option>
                  {projectInterests.map((interest) => (
                    <option key={interest} value={interest}>
                      {interest}
                    </option>
                  ))}
                </select>
                {fieldError("projectType")}
              </div>

              {/* Budget */}
              <div>
                <label
                  htmlFor={`${baseId}-budget`}
                  className="mb-1.5 block text-sm font-semibold text-content"
                >
                  Budget range{" "}
                  <span className="font-normal text-content-muted">(optional)</span>
                </label>
                <select
                  id={`${baseId}-budget`}
                  name="budget"
                  value={values.budget}
                  onChange={(event) => setField("budget", event.target.value)}
                  aria-describedby={describedBy("budget", true)}
                  className={cn(inputBase, inputIdle, "appearance-none pr-10")}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%234B5563' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 1rem center",
                    backgroundSize: "1rem",
                  }}
                >
                  <option value="">Select a range</option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
                <p id={`${baseId}-budget-hint`} className="mt-1.5 text-xs leading-relaxed text-content-muted">
                  A rough range helps us match the scope to your budget. It is
                  not a commitment.
                </p>
              </div>

              {/* Timeline */}
              <div>
                <label
                  htmlFor={`${baseId}-timeline`}
                  className="mb-1.5 block text-sm font-semibold text-content"
                >
                  Ideal timeline{" "}
                  <span className="font-normal text-content-muted">(optional)</span>
                </label>
                <select
                  id={`${baseId}-timeline`}
                  name="timeline"
                  value={values.timeline}
                  onChange={(event) => setField("timeline", event.target.value)}
                  aria-describedby={describedBy("timeline")}
                  className={cn(inputBase, inputIdle, "appearance-none pr-10")}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%234B5563' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 1rem center",
                    backgroundSize: "1rem",
                  }}
                >
                  <option value="">Select a timeline</option>
                  {timelineOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label
                  htmlFor={`${baseId}-message`}
                  className="mb-1.5 block text-sm font-semibold text-content"
                >
                  Project brief <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id={`${baseId}-message`}
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(event) => setField("message", event.target.value)}
                  onBlur={() => onBlur("message")}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={describedBy("message", true)}
                  placeholder="What are you trying to build, fix or automate? Tell us about your workflow, the tools you use today and what a good outcome looks like."
                  className={cn(
                    inputBase,
                    "min-h-[8.5rem] resize-y leading-relaxed",
                    errors.message ? inputError : inputIdle
                  )}
                />
                <p
                  id={`${baseId}-message-hint`}
                  className="mt-1.5 text-xs leading-relaxed text-content-muted"
                >
                  The more context you share, the more specific our first reply
                  can be.
                </p>
                {fieldError("message")}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-xs leading-relaxed text-content-muted">
                We use your details only to respond to this enquiry. Read our{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-content underline underline-offset-2 hover:text-brand"
                >
                  Privacy Policy
                </Link>
                .
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[3rem] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-base font-semibold text-white shadow-soft-sm transition-[background-color,transform] duration-200 ease-smooth hover:bg-brand-dark active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
              >
                <span>{isSubmitting ? "Sending your brief…" : "Send project brief"}</span>
                {!isSubmitting && (
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {isSubmitting ? "Submitting your enquiry." : ""}
            </p>
          </form>
        )}
      </div>

      {/* Contact details and next steps */}
      <aside className="space-y-6" aria-label="Contact details and next steps">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <Eyebrow>Talk to us directly</Eyebrow>
          <h2 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-content">
            Prefer a conversation?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-content-secondary">
            Send a WhatsApp message or an email and we will take it from there.
          </p>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center gap-3 rounded-xl border border-line bg-surface-secondary px-4 py-3 transition-colors hover:border-success/40 hover:bg-success-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success text-white">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-content">
                    Chat on WhatsApp
                  </span>
                  <span className="block text-sm text-content-secondary">
                    {siteConfig.whatsappDisplay}
                  </span>
                </span>
                <ArrowUpRight
                  className="ml-auto h-4 w-4 shrink-0 text-content-muted transition-transform duration-200 ease-smooth group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  aria-hidden="true"
                />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex min-h-14 items-center gap-3 rounded-xl border border-line bg-surface-secondary px-4 py-3 transition-colors hover:border-brand/30 hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-content">
                    Email us
                  </span>
                  <span className="block break-all text-sm text-content-secondary">
                    {siteConfig.email}
                  </span>
                </span>
                <ArrowUpRight
                  className="ml-auto h-4 w-4 shrink-0 text-content-muted transition-transform duration-200 ease-smooth group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  aria-hidden="true"
                />
              </a>
            </li>
            <li className="flex min-h-14 items-center gap-3 rounded-xl border border-line bg-surface-secondary px-4 py-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-content">
                  Where we work
                </span>
                <span className="block text-sm text-content-secondary">
                  {siteConfig.locationLine}
                </span>
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-surface-secondary p-6 sm:p-7">
          <h2 className="text-base font-semibold text-content">
            What happens after you send this
          </h2>
          <ol className="mt-4 space-y-4">
            {[
              {
                title: "We review your brief",
                text: "Your enquiry goes to our team. We read it properly and check whether we are the right fit.",
              },
              {
                title: "A short discovery conversation",
                text: "If it looks like a match, we schedule a call to understand the workflow, users and constraints.",
              },
              {
                title: "A written proposal",
                text: "You receive a scoped proposal with deliverables, milestones, timeline and fees. Work starts only after you approve it.",
              },
            ].map((step, index) => (
              <li key={step.title} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white font-mono text-xs font-semibold text-brand ring-1 ring-line"
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-content">{step.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-content-secondary">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-content-secondary">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
          <p>
            No pressure and no obligation. Scope, milestones, timeline and fees
            are agreed in writing before any work begins.
          </p>
        </div>
      </aside>
    </div>
  );
}
