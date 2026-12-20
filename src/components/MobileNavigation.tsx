"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { products } from "@/data/products";
import { siteConfig, whatsappHref } from "@/data/site";
import { AccessibleDialog } from "./ui/AccessibleDialog";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

const links = [
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Mobile navigation drawer. Built on AccessibleDialog so focus trapping,
 * Escape-to-close, body scroll lock and focus restoration are handled.
 */
export function MobileNavigation({ open, onClose, pathname }: MobileNavigationProps) {
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <AccessibleDialog
      open={open}
      onClose={onClose}
      title="Navigation menu"
      hideTitle
      className="relative z-10 ml-auto flex h-[100dvh] max-h-[100dvh] w-full max-w-[400px] flex-col overflow-hidden border-l border-line bg-white shadow-soft-lg outline-none"
    >
      <div id="mobile-navigation" className="flex h-full flex-col overflow-y-auto bg-white">
        <nav aria-label="Mobile" className="flex-1 px-5 pb-6 pt-2 sm:px-6">
          <p className="px-1 pb-2 text-[0.8125rem] font-semibold text-content-muted">
            Products
          </p>
          <ul className="mb-5 grid grid-cols-1 gap-0.5 border-b border-line pb-5">
            {products.map((product) => {
              const href = `/products/${product.id}`;
              const active = isActive(href);
              return (
                <li key={product.id}>
                  <Link
                    href={href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2 text-[0.9375rem] font-medium transition-colors",
                      active
                        ? "bg-brand-soft text-brand-dark"
                        : "text-content hover:bg-surface-secondary",
                    ].join(" ")}
                  >
                    <span>{product.name}</span>
                    <span className="text-xs font-normal text-content-muted">
                      {product.kind === "live" ? "Live" : "Solution"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="px-1 pb-2 text-[0.8125rem] font-semibold text-content-muted">
            Explore
          </p>
          <ul className="space-y-0.5">
            <li>
              <Link
                href="/products"
                onClick={onClose}
                aria-current={pathname === "/products" ? "page" : undefined}
                className={[
                  "flex min-h-12 items-center rounded-xl px-3 text-xl font-semibold tracking-[-0.02em] transition-colors",
                  pathname === "/products"
                    ? "bg-brand-soft text-brand-dark"
                    : "text-content hover:bg-surface-secondary",
                ].join(" ")}
              >
                All products
              </Link>
            </li>
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "flex min-h-12 items-center rounded-xl px-3 text-xl font-semibold tracking-[-0.02em] transition-colors",
                      active
                        ? "bg-brand-soft text-brand-dark"
                        : "text-content hover:bg-surface-secondary",
                    ].join(" ")}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-line bg-surface-secondary px-5 py-5 sm:px-6">
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-content px-5 py-3 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-brand"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-5 py-3 text-[0.9375rem] font-semibold text-content transition-colors hover:border-content"
          >
            <WhatsAppIcon className="h-4 w-4 text-success" />
            <span>Chat on WhatsApp</span>
          </a>
          <div className="flex flex-col gap-1.5 pt-1 text-sm text-content-secondary">
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={onClose}
              className="inline-flex min-h-11 items-center gap-2 hover:text-content"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              {siteConfig.email}
            </a>
            <p className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {siteConfig.locationLine}
            </p>
          </div>
        </div>
      </div>
    </AccessibleDialog>
  );
}
