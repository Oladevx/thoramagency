import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import type { Product } from "@/data/products";
import { BrowserFrame } from "./ui/BrowserFrame";
import { Badge } from "./ui/Badge";
import { SolutionIllustration } from "./illustrations/SolutionIllustration";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
  headingLevel?: "h2" | "h3";
  /** Show first three benefits as a short list. */
  showBenefits?: boolean;
}

export function ProductCard({
  product,
  className,
  headingLevel: Heading = "h3",
  showBenefits = true,
}: ProductCardProps) {
  const image = product.images[0];

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[border-color,box-shadow,transform] duration-300 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-soft-md",
        className
      )}
    >
      <div className="bg-surface-secondary p-4">
        {image ? (
          <BrowserFrame label={`${product.name} preview`} compact className="shadow-soft-sm">
            <div className="p-1.5">
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full rounded-md"
              />
            </div>
          </BrowserFrame>
        ) : (
          <div className="overflow-hidden rounded-xl border border-line bg-white">
            <SolutionIllustration type={product.illustration} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={product.kind === "live" ? "success" : "brand"} dot>
            {product.kindLabel}
          </Badge>
          <span className="text-xs font-medium text-content-muted">{product.category}</span>
        </div>

        <Heading className="type-card mt-3 text-content">
          <Link
            href={`/products/${product.id}`}
            className="rounded-sm transition-colors duration-200 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {/* Stretch the heading link across the card for a large click target */}
            <span className="after:absolute after:inset-0 after:content-['']">{product.name}</span>
          </Link>
        </Heading>
        <p className="mt-1.5 text-[0.9375rem] font-medium leading-snug text-content">
          {product.tagline}
        </p>

        {showBenefits && (
          <ul className="mt-4 space-y-1.5 text-sm text-content-secondary">
            {product.benefits.slice(0, 3).map((benefit) => (
              <li key={benefit} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/50" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
          <Link
            href={`/products/${product.id}`}
            className="group inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            <span>View product details</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
          {product.demoUrl && (
            <a
              href={product.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-content-secondary transition-colors hover:text-content"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
