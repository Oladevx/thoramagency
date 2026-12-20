import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  /** Arrow position; set "none" for a plain underlined link. */
  arrow?: "right" | "up-right" | "none";
  external?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
}

function Arrow({ kind }: { kind: "right" | "up-right" }) {
  if (kind === "up-right") {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
      >
        <path
          d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="h-3.5 w-3.5 transition-transform duration-200 ease-smooth group-hover:translate-x-[3px]"
    >
      <path
        d="M3 8h9.5M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TextLink({
  href,
  children,
  className,
  arrow = "right",
  external,
  onClick,
  ...rest
}: TextLinkProps) {
  const classes = cn(
    "group inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand transition-colors duration-200 hover:text-brand-dark",
    className
  );
  const content = (
    <>
      <span>{children}</span>
      {arrow !== "none" && <Arrow kind={arrow} />}
    </>
  );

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
        onClick={onClick}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick} {...rest}>
      {content}
    </Link>
  );
}
