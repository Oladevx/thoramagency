import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FinalCTA } from "@/components/FinalCTA";
import { articles } from "@/data/articles";
import { siteConfig } from "@/data/site";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const article = articles.find((item) => item.slug === params.slug);
  if (!article) return { title: "Article not found" };
  return {
    title: `${article.title} — Thoram Insights`,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: `${article.title} — Thoram Group`,
      description: article.excerpt,
      url: `/insights/${article.slug}`,
    },
  };
}

type Block =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; text: string };

function parseContent(content: string, title: string): Block[] {
  const blocks: Block[] = [];
  const chunks = content
    .split("\n\n")
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  for (const chunk of chunks) {
    const headingMatch = chunk.match(/^(#{1,3})\s+([\s\S]+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].replace(/\s*\n\s*/g, " ").trim();
      if (level === 1 && text === title) continue;
      blocks.push({ type: level === 1 ? "h2" : level === 2 ? "h2" : "h3", text });
      continue;
    }
    if (chunk.startsWith("```")) {
      blocks.push({ type: "code", text: chunk.replace(/^```[a-zA-Z]*\n?/, "").replace(/```$/, "") });
      continue;
    }
    if (/^[*-]\s/m.test(chunk)) {
      const items = chunk
        .split("\n")
        .map((line) => line.replace(/^[*-]\s+/, "").replace(/^###\s+/, "").trim())
        .filter((line) => line && !line.startsWith("---"));
      if (items.length > 0) blocks.push({ type: "list", items });
      continue;
    }
    if (chunk === "---") continue;
    const text = chunk
      .replace(/\*\*(.+?)\*\*/g, "$1")
      .replace(/\s*\n\s*/g, " ")
      .trim();
    if (text) blocks.push({ type: "p", text });
  }

  return blocks;
}

export default function ArticlePage({ params }: PageProps) {
  const article = articles.find((item) => item.slug === params.slug);
  if (!article) notFound();

  const relatedArticles = articles.filter((item) => item.slug !== article.slug).slice(0, 3);
  const blocks = parseContent(article.content, article.title);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Insights", item: `${siteConfig.url}/insights` },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${siteConfig.url}/insights/${article.slug}`,
      },
    ],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line bg-brand-soft">
        <Container className="pb-10 pt-8 sm:pb-14 lg:pb-16 lg:pt-10">
          <Link
            href="/insights"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All insights
          </Link>
          <div className="mt-5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-content-secondary">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-dark">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-content-muted" aria-hidden="true" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-content-muted" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>
            <h1 className="type-h1 mt-5 text-content">{article.title}</h1>
            <p className="type-lead mt-5">{article.excerpt}</p>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="section-y-tight">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
            <div className="min-w-0 max-w-3xl">
              <div className="space-y-6 border-t border-line pt-8 text-[1.0625rem] leading-relaxed text-content-secondary">
                {blocks.map((block, index) => {
                  if (block.type === "h2") {
                    return (
                      <h2
                        key={index}
                        className="pt-2 text-2xl font-semibold tracking-[-0.02em] text-content"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === "h3") {
                    return (
                      <h3
                        key={index}
                        className="pt-1 text-xl font-semibold tracking-[-0.015em] text-content"
                      >
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.type === "code") {
                    return (
                      <pre
                        key={index}
                        className="overflow-x-auto rounded-xl border border-line bg-surface-secondary p-4 font-mono text-sm leading-relaxed text-content"
                      >
                        <code>{block.text}</code>
                      </pre>
                    );
                  }
                  if (block.type === "list") {
                    return (
                      <ul key={index} className="space-y-2.5 pl-1">
                        {block.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return <p key={index}>{block.text}</p>;
                })}
              </div>

              <div className="mt-12 rounded-2xl border border-line bg-surface-secondary p-6 sm:p-7">
                <Eyebrow>Next step</Eyebrow>
                <h2 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-content">
                  Have a problem worth solving?
                </h2>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-content-secondary">
                  Tell us what you are trying to build, fix or automate. We
                  will reply with next steps and a scoped written proposal.
                </p>
                <Link
                  href="/contact"
                  className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-content px-5 text-sm font-semibold text-white transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:h-fit" aria-label="Related insights">
              <h2 className="text-base font-semibold text-content">
                Related insights
              </h2>
              <ul className="mt-4 space-y-3">
                {relatedArticles.map((related) => (
                  <li key={related.slug}>
                    <Link
                      href={`/insights/${related.slug}`}
                      className="group block rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 ease-smooth hover:border-line-strong hover:shadow-soft-sm"
                    >
                      <span className="text-xs font-medium text-brand-dark">
                        {related.category}
                      </span>
                      <span className="mt-1.5 block text-[0.9375rem] font-semibold leading-snug text-content group-hover:text-brand">
                        {related.title}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-content-muted">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {related.readTime}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/insights"
                className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                View all insights
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      <FinalCTA
        eyebrow="Start a project"
        title="Let's build something useful."
        description="Share the workflow, product idea or bottleneck. We will reply with clear next steps and a scoped written proposal."
        primaryHref="/contact"
      />
    </article>
  );
}
