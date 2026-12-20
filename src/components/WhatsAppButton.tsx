import { whatsappHref } from "@/data/site";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

/**
 * Persistent WhatsApp contact button. One destination, no pulsing animation
 * or fake unread indicators; respects device safe-area insets.
 */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Thoram Group on WhatsApp (opens in a new tab)"
      title="Chat on WhatsApp"
      className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-success text-white shadow-[0_8px_24px_rgba(8,122,85,0.32)] transition-[background-color,transform,box-shadow] duration-200 ease-smooth hover:-translate-y-0.5 hover:bg-[#066544] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-success print:hidden"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
