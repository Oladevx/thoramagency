import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: true },
};

const helpfulLinks = [
  {
    href: "/products",
    title: "Products",
    description: "Live platforms and productised solutions we have built.",
  },
  {
    href: "/services",
    title: "Services",
    description: "Business systems, customer platforms, mobile, AI and strategy.",
  },
  {
    href: "/case-studies",
    title: "Case studies",
    description: "Real products with screenshots, capabilities and reported results.",
  },
];

export default function NotFound() {
  return (
    <section className="bg-brand-soft">
      <Container className="section-y-tight">
        <div className="max-w-3xl">
          <Eyebrow>404 — Page not found</Eyebrow>
          <h1 className="type-h1 mt-4 text-content">
            We could not find that page.
          </h1>
          <p className="type-lead mt-5">
            The address may have changed, or the link may be incomplete. Try
            one of these routes instead, or start a project with us.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="/" size="lg">
              <span>Back to homepage</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/contact" size="lg" variant="outline">
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {helpfulLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 ease-smooth hover:border-line-strong hover:shadow-soft-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span className="text-base font-semibold text-content group-hover:text-brand">
                  {item.title}
                </span>
                <span className="mt-1.5 text-sm leading-relaxed text-content-secondary">
                  {item.description}
                </span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">
                  Visit
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
