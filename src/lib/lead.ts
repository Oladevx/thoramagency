import { createCRMLead, checkLeadSynced } from "./crm";

export const WHATSAPP_NUMBER = "2349067914511";

export interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  interest: string;
  budget?: string;
  timeline?: string;
  message: string;
  source?: string;
}

export interface LeadSubmitResult {
  /** True when the enquiry was saved to the CRM queue (local cache at minimum). */
  ok: boolean;
  /** True when the best-effort Supabase write also succeeded. */
  synced: boolean;
  /** Identifier assigned to the lead, when saved. */
  leadId?: string;
  error?: string;
}

export function buildLeadMessage(p: LeadPayload): string {
  return [
    "New project enquiry — Thoram Group",
    "──────────────────────────",
    `Name: ${p.name}`,
    `Email: ${p.email}`,
    p.phone ? `Phone / WhatsApp: ${p.phone}` : "",
    p.company ? `Company: ${p.company}` : "",
    `Service: ${p.interest}`,
    p.budget ? `Target budget: ${p.budget}` : "",
    p.timeline ? `Timeline: ${p.timeline}` : "",
    "",
    "Project brief:",
    p.message,
    "──────────────────────────",
    "Sent via thoramgroup.com",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Direct WhatsApp chat link pre-filled with the enquiry details. */
export function buildLeadWhatsAppHref(p: LeadPayload): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildLeadMessage(p))}`;
}

/**
 * Saves an enquiry through the existing CRM pipeline (`createCRMLead`) and
 * optionally opens a pre-filled WhatsApp chat.
 *
 * The CRM writes to the browser cache first and then attempts a best-effort
 * Supabase insert. A resolved promise means the lead was queued locally; it
 * does not guarantee the remote Supabase write succeeded. The returned
 * `synced` flag reports whether the remote check succeeded so the UI can be
 * honest about delivery.
 */
export async function submitLeadAndDispatch(
  p: LeadPayload,
  openWhatsApp: boolean = true
): Promise<LeadSubmitResult> {
  let result: LeadSubmitResult = { ok: false, synced: false };

  try {
    // 1. Save through the Internal CRM backend
    const lead = await createCRMLead({
      name: p.name,
      email: p.email,
      phone: p.phone,
      company: p.company,
      service: p.interest,
      budget: p.budget,
      timeline: p.timeline,
      message: p.message,
      source: p.source || "Website Contact Form",
    });

    // Check whether the lead reached the remote database (read-only, best-effort).
    const synced = await checkLeadSynced(lead.id);

    result = { ok: true, synced, leadId: lead.id };
  } catch (e) {
    console.error("CRM auto-save failed:", e);
    result = {
      ok: false,
      synced: false,
      error: e instanceof Error ? e.message : "Unable to save the enquiry.",
    };
  }

  // 2. Optional WhatsApp hand-off (legacy callers rely on this default)
  if (openWhatsApp && typeof window !== "undefined") {
    window.open(buildLeadWhatsAppHref(p), "_blank", "noopener,noreferrer");
  }

  return result;
}

export function submitLeadViaWhatsApp(p: LeadPayload): void {
  void submitLeadAndDispatch(p, true);
}

export function mailtoFallback(p: LeadPayload): string {
  const subject = encodeURIComponent(`Project enquiry — ${p.name} (${p.interest})`);
  const body = encodeURIComponent(buildLeadMessage(p));
  return `mailto:hello@thoramgroup.com?subject=${subject}&body=${body}`;
}
