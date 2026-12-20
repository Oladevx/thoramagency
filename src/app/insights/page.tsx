import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FinalCTA } from "@/components/FinalCTA";
import { articles } from "@/data/articles";
import { defaultOgImage } from "@/data/site";

export const metadata: Metadata = {
  title: "Insights — Engineering, Automation & Growth Notes",
  description:
    "Articles and practical guides from Thoram Group on software engineering, automation, CRM integration and digital growth.",
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Insights — Thoram Group",
    description:
      "Articles and practical guides on software engineering, automation and growth.",
    url: "/insights",
    images: [defaultOgImage],
  },
};

export default function InsightsPage() {
  return (
    <>
      <section className="border-b border-line bg-brand-soft">
        <Container className="hero-pad">
          <div className="max-w-3xl">
            <Eyebrow>Insights</Eyebrow>
            <h1 className="type-h1 mt-4 text-content">
              Notes on building software that earns its place.
            </h1>
            <p className="type-lead mt-5">
              Practical articles on engineering, automation and growth from the
              Thoram Group team.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="section-y-tight">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-[border-color,box-shadow,transform] duration-300 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-soft-md"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-content-muted">
                  <span className="rounded-full bg-brand-soft px-2.5 py-1 font-medium text-brand-dark">
                    {article.category}
                  </span>
                  <span>{article.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.015em] text-content">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="rounded-sm transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  >
                    <span className="after:absolute after:inset-0 after:content-['']">
                      {article.title}
                    </span>
                  </Link>
                </h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-content-secondary">
                  {article.excerpt}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand">
                  Read article
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA
        eyebrow="Have a project in mind?"
        title="Turn the idea into working software."
        description="Tell us what you want to build, fix or automate. We will reply with next steps and a scoped written proposal."
        primaryHref="/contact"
      />
    </>
  );
}
