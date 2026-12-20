"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionEntry {
  question: string;
  answer: ReactNode;
}

interface AccordionProps {
  items: AccordionEntry[];
  /** Allow several panels open at the same time (default: single-open). */
  allowMultiple?: boolean;
  /** Index open on first render; omit for all closed. */
  defaultOpen?: number;
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Accessible disclosure accordion. Each trigger is a real <button> with
 * aria-expanded and aria-controls wired to its region. Panels stay in the DOM
 * (hidden attribute) so content is available to search engines.
 */
export function Accordion({
  items,
  allowMultiple = false,
  defaultOpen,
  className,
  tone = "light",
}: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<number[]>(
    typeof defaultOpen === "number" ? [defaultOpen] : []
  );

  const toggle = (index: number) => {
    setOpen((prev) => {
      if (prev.includes(index)) return prev.filter((i) => i !== index);
      return allowMultiple ? [...prev, index] : [index];
    });
  };

  return (
    <div
      className={cn(
        "divide-y",
        tone === "dark" ? "divide-white/[0.12]" : "divide-line",
        className
      )}
    >
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={item.question}>
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className={cn(
                  "flex min-h-[3.5rem] w-full items-center justify-between gap-4 py-4 text-left text-[1.0625rem] font-semibold transition-colors duration-200 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2",
                  tone === "dark"
                    ? "text-white hover:text-brand-light focus-visible:outline-white"
                    : "text-content hover:text-brand focus-visible:outline-brand"
                )}
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-200 ease-smooth",
                    tone === "dark"
                      ? "border-white/15 bg-white/5 text-white"
                      : "border-line bg-surface-secondary text-content-secondary",
                    isOpen && "rotate-180"
                  )}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="pb-5 pr-10"
            >
              <div
                className={cn(
                  "text-[0.9375rem] leading-relaxed",
                  tone === "dark" ? "text-content-inverse-muted" : "text-content-secondary"
                )}
              >
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
