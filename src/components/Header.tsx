"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { products } from "@/data/products";
import { IconButton } from "./ui/IconButton";
import { MobileNavigation } from "./MobileNavigation";

const primaryLinks = [
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const productLinks = products.map((product) => ({
  label: product.name,
  href: `/products/${product.id}`,
  category: product.category,
  live: product.kind === "live",
}));

export function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close transient navigation on route change.
  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!productsOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && !target.closest("[data-products-menu]")) {
        setProductsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProductsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [productsOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const productsActive = pathname.startsWith("/products");

  return (
    <>
      <header
        className={[
          "sticky top-0 z-50 border-b bg-white/[0.92] backdrop-blur-md transition-[height,box-shadow,border-color] duration-300 ease-smooth",
          scrolled
            ? "h-16 border-line shadow-[0_1px_2px_rgba(17,17,19,0.04)] lg:h-[68px]"
            : "h-[72px] border-line/70 lg:h-20",
        ].join(" ")}
      >
        <div className="mx-auto flex h-full w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Brand */}
          <Link
            href="/"
            aria-label="Thoram Group — home"
            className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg"
          >
            <img
              src="/icon.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            <span className="text-[1.0625rem] font-bold tracking-[-0.025em] text-content">
              Thoram Group
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {/* Products disclosure */}
            <div className="relative" data-products-menu>
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-controls="header-products-menu"
                onClick={() => setProductsOpen((open) => !open)}
                className={[
                  "relative inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors duration-200",
                  productsActive || productsOpen
                    ? "text-content"
                    : "text-content-secondary hover:text-content",
                ].join(" ")}
              >
                Products
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className={[
                    "h-3 w-3 transition-transform duration-200 ease-smooth",
                    productsOpen ? "rotate-180" : "",
                  ].join(" ")}
                >
                  <path
                    d="M2.5 4.5 6 8l3.5-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {(productsActive || productsOpen) && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-brand"
                  />
                )}
              </button>

              {productsOpen && (
                <div
                  id="header-products-menu"
                  className="absolute left-0 top-full z-50 mt-1 w-[600px] rounded-2xl border border-line bg-white p-2.5 shadow-soft-md"
                >
                  <ul className="grid grid-cols-2 gap-0.5">
                    {productLinks.map((product) => (
                      <li key={product.href}>
                        <Link
                          href={product.href}
                          onClick={() => setProductsOpen(false)}
                          className="group flex items-start gap-2.5 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-surface-secondary focus-visible:bg-surface-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className={[
                              "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                              product.live ? "bg-success" : "bg-brand/50",
                            ].join(" ")}
                          />
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold leading-snug text-content group-hover:text-brand-dark">
                              {product.label}
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-content-muted">
                              {product.category}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-1.5 flex items-center justify-between gap-3 border-t border-line px-3 pb-1 pt-2.5">
                    <span className="inline-flex items-center gap-3 text-xs text-content-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success" />
                        Live product
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand/50" />
                        Productised solution
                      </span>
                    </span>
                    <Link
                      href="/products"
                      onClick={() => setProductsOpen(false)}
                      className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-brand hover:text-brand-dark"
                    >
                      View all products
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {primaryLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "relative inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-200",
                    active ? "text-content" : "text-content-secondary hover:text-content",
                  ].join(" ")}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-brand"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden min-h-11 items-center gap-1.5 rounded-full bg-content px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-smooth hover:bg-brand active:translate-y-px lg:inline-flex"
            >
              <span>Start a Project</span>
              <svg
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
                className="h-3.5 w-3.5"
              >
                <path
                  d="M3.5 10.5 10.5 3.5M4.75 3.5h5.75v5.75"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <IconButton
              label="Open navigation menu"
              variant="ghost"
              onClick={() => setMobileOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </IconButton>
          </div>
        </div>
      </header>

      <MobileNavigation
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
