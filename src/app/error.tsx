"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled runtime error:", error);
  }, [error]);

  return (
    <section className="bg-surface-secondary">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-center px-5 py-20 sm:px-8 sm:py-28">
        <div className="w-full max-w-lg rounded-2xl border border-line bg-white p-7 text-center shadow-soft-sm sm:p-10">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent-text">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="type-h3 mt-5 text-content">Something went wrong.</h1>
          <p className="mx-auto mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-content-secondary">
            An unexpected error stopped this page from loading. You can try
            again, or head back to the homepage.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-5 py-2.5 text-sm font-semibold text-content transition-colors duration-200 hover:border-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Back to homepage
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
