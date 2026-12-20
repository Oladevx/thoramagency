"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { AccessibleDialog } from "./AccessibleDialog";
import { BrowserFrame } from "./BrowserFrame";
import { IconButton } from "./IconButton";
import type { ProductImage } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: ProductImage[];
  /** Short product name used in dialog titles and accessible labels. */
  name: string;
  /** Optional address label shown in the browser chrome. */
  chromeLabel?: string;
  /** Show the gallery in "lightbox" style with browser chrome (default) or bare. */
  frame?: boolean;
  className?: string;
}

/**
 * Screenshot gallery: one large preview, thumbnail switcher, and an
 * accessible full-size dialog with previous / next controls and keyboard
 * arrow support. Images are never cropped or distorted.
 */
export function ProductGallery({
  images,
  name,
  chromeLabel,
  frame = true,
  className,
}: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  const total = images.length;
  const current = images[Math.min(active, total - 1)];

  const go = useCallback(
    (dir: number) => {
      setActive((prev) => (prev + dir + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  if (total === 0 || !current) return null;

  const preview = (
    <figure className="m-0">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        aria-label={`Open larger preview of ${current.alt}`}
      >
        <img
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full rounded-xl"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#111113]/80 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" />
          Expand
        </span>
      </button>
    </figure>
  );

  return (
    <div className={cn("space-y-3", className)}>
      {frame ? (
        <BrowserFrame label={chromeLabel}>
          <div className="p-2 sm:p-3">{preview}</div>
        </BrowserFrame>
      ) : (
        preview
      )}

      {total > 1 && (
        <div
          role="group"
          aria-label={`${name} screenshots`}
          className="flex gap-2.5 overflow-x-auto pb-1"
        >
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show screenshot ${index + 1} of ${total}: ${image.alt}`}
              aria-pressed={index === active}
              className={cn(
                "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-white transition-[border-color,opacity] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                index === active
                  ? "border-brand opacity-100"
                  : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <img
                src={image.src}
                alt=""
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}

      <AccessibleDialog
        open={open}
        onClose={() => setOpen(false)}
        title={`${name} — screenshot ${active + 1} of ${total}`}
        toolbar={
          total > 1 ? (
            <>
              <IconButton
                label="Previous screenshot"
                variant="ghost"
                className="h-10 w-10"
                onClick={() => go(-1)}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </IconButton>
              <IconButton
                label="Next screenshot"
                variant="ghost"
                className="h-10 w-10"
                onClick={() => go(1)}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </IconButton>
            </>
          ) : undefined
        }
      >
        <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            className="mx-auto block h-auto max-h-[76dvh] w-auto max-w-full rounded-lg bg-white shadow-soft-md"
          />
        </div>
      </AccessibleDialog>
    </div>
  );
}
