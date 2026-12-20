import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline" | "inverse" | "inverse-outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  href?: string;
  type?: "button" | "submit" | "reset";
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** External links open in a new tab with safe rel attributes. */
  external?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
  "aria-busy"?: boolean;
  form?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-smooth active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-dark shadow-soft-sm focus-visible:outline-brand",
  dark: "bg-content text-white hover:bg-[#26262b] shadow-soft-sm focus-visible:outline-content",
  outline:
    "border border-line-strong bg-white text-content hover:border-content hover:bg-surface-secondary",
  inverse:
    "bg-white text-content hover:bg-brand-soft focus-visible:outline-white",
  "inverse-outline":
    "border border-white/25 bg-white/[0.04] text-white hover:border-white/50 hover:bg-white/10 focus-visible:outline-white",
  ghost: "text-content hover:bg-surface-secondary",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 py-2 text-sm",
  md: "min-h-11 px-5 py-2.5 text-[0.9375rem]",
  lg: "min-h-[3rem] px-6 py-3 text-base",
};

export function Button({
  href,
  type = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  external,
  disabled,
  onClick,
  form,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const isExternal =
      external ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:");

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      form={form}
      {...rest}
    >
      {children}
    </button>
  );
}
