import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { products } from "@/data/products";
import { servicesData } from "@/data/services";
import { siteConfig, whatsappHref } from "@/data/site";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const footerProductIds = ["eduthoram-os", "proptech-crm", "manna-mobile", "careflow-suite", "directstay-engine"];
const footerProducts = footerProductIds
  .map((id) => products.find((product) => product.id === id))
  .filter((product): product is (typeof products)[number] => Boolean(product));

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="surface-dark border-t border-white/10 bg-[#111113] text-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <Link
              href="/"
              aria-label="Thoram Group — home"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-lg"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-white p-1">
                <img
                  src="/icon.png"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
              </span>
              <span className="text-[1.0625rem] font-bold tracking-[-0.02em] text-white">
                Thoram Group
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-content-inverse-muted">
              A product engineering and technology studio designing and building
              business systems, customer platforms, mobile apps and AI automation.
            </p>
            <div className="mt-5 space-y-1 text-sm text-content-inverse-muted">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.locationLine}</span>
              </p>
            </div>
          </div>

          {/* Products */}
          <nav aria-label="Products" className="md:col-span-2">
            <h2 className="text-sm font-semibold text-white">Products</h2>
            <ul className="mt-3.5 space-y-0.5">
              {footerProducts.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.id}`}
                    className="inline-flex min-h-11 items-center text-sm text-content-inverse-muted transition-colors hover:text-white"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-[#C9B8FF] transition-colors hover:text-white"
                >
                  All products
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services" className="md:col-span-2">
            <h2 className="text-sm font-semibold text-white">Services</h2>
            <ul className="mt-3.5 space-y-0.5">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="inline-flex min-h-11 items-center text-sm text-content-inverse-muted transition-colors hover:text-white"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-[#C9B8FF] transition-colors hover:text-white"
                >
                  All services
                </Link>
              </li>
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company" className="md:col-span-2">
            <h2 className="text-sm font-semibold text-white">Company</h2>
            <ul className="mt-3.5 space-y-0.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-content-inverse-muted transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-7 text-sm font-semibold text-white">Legal</h2>
            <ul className="mt-3.5 space-y-0.5">
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex min-h-11 items-center text-sm text-content-inverse-muted transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-flex min-h-11 items-center text-sm text-content-inverse-muted transition-colors hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 md:col-span-2">
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-11 items-center gap-2 break-all text-content-inverse-muted transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href="tel:+2349067914511"
                  className="inline-flex min-h-11 items-center gap-2 text-content-inverse-muted transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-content-inverse-muted transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#7EE0B8]" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pb-14 pt-6 text-sm text-content-inverse-muted sm:flex-row sm:items-center sm:justify-between sm:pb-2">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="hidden sm:inline">Lagos, Nigeria &middot; Working Globally</span>
            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg font-medium text-white transition-colors hover:text-[#C9B8FF]"
            >
              Back to top
              <span aria-hidden="true">&uarr;</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
