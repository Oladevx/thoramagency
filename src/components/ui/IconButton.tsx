import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IconButtonProps {
  /** Accessible name announced to assistive tech; also shown as a tooltip. */
  label: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  variant?: "light" | "dark" | "ghost";
  external?: boolean;
  type?: "button" | "submit";
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
  "aria-haspopup"?: "dialog" | "menu" | boolean;
  "data-autofocus"?: boolean;
}

const variants = {
  light:
    "bg-white/95 text-content border border-line hover:border-content hover:bg-white shadow-soft-sm",
  dark: "bg-content text-white border border-white/10 hover:bg-brand",
  ghost: "bg-transparent text-content hover:bg-surface-secondary",
} as const;

/** Square 44px icon-only control with a required accessible label. */
export function IconButton({
  label,
  href,
  onClick,
  children,
  className,
  variant = "light",
  external,
  type = "button",
  ...rest
}: IconButtonProps) {
  const classes = cn(
    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-[background-color,border-color,color,transform] duration-200 ease-smooth active:translate-y-px",
    variants[variant],
    className
  );

  if (href) {
    const isExternal = external || href.startsWith("http");
    if (isExternal) {
      return (
        <a
          href={href}
          aria-label={label}
          title={label}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={label} title={label} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={classes}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
