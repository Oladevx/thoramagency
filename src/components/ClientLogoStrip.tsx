import Link from "next/link";
import { cn } from "@/lib/utils";

interface ClientLogoStripProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Selected client names set as typographic wordmarks. No third-party logo
 * files exist in the repository, so names are shown as honest text rather
 * than recreated marks.
 */
const clients = [
  { name: "EduThoram Schools Network", slug: "eduthoram-portal" },
  { name: "Scale Wealth Estate", slug: "scalewealth-crm" },
  { name: "Manna Bible Project", slug: "manna-bible" },
  { name: "D-Wealth Global", slug: "dwealth-crm" },
  { name: "Nissie Ideal Shelters", slug: "nissie-shelters" },
];

export function ClientLogoStrip({ tone = "light", className }: ClientLogoStripProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <p
        className={cn(
          "text-sm font-medium",
          tone === "dark" ? "text-content-inverse-muted" : "text-content-muted"
        )}
      >
        Selected clients and products
      </p>
      <ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5 sm:gap-x-8">
        {clients.map((client) => (
          <li key={client.slug}>
            <Link
              href={`/case-studies/${client.slug}`}
              className={cn(
                "inline-flex min-h-11 items-center text-[0.9375rem] font-semibold tracking-[-0.01em] transition-colors duration-200",
                tone === "dark"
                  ? "text-white/85 hover:text-white"
                  : "text-content-secondary hover:text-content"
              )}
            >
              {client.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
