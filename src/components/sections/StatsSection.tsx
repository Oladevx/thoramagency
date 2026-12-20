import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Metric } from "@/components/ui/Metric";
import { impactStats, statsNote, type ImpactStat } from "@/data/site";

interface StatsSectionProps {
  stats?: ImpactStat[];
  note?: string;
  eyebrow?: string;
  title?: string;
}

/**
 * Open, editorial stat band — no enclosing card. Values are existing Thoram
 * Group project figures; see CONTENT_AUDIT.md for verification notes.
 */
export function StatsSection({
  stats = impactStats,
  note = statsNote,
  eyebrow = "Impact in numbers",
  title = "Outcomes our clients can point to.",
}: StatsSectionProps) {
  return (
    <section className="border-b border-line bg-white" aria-labelledby="impact-heading">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id="impact-heading" className="type-h3 mt-3 text-content">
              {title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-content-muted md:text-right">
            {note}
          </p>
        </div>

        <dl className="mt-9 grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-10">
          {stats.map((stat) => (
            <div key={stat.label} className="min-w-0 border-t border-line pt-5">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="m-0">
                <Metric
                  value={stat.value}
                  label={stat.label}
                  description={stat.description}
                />
                {stat.href && stat.linkLabel && (
                  <Link
                    href={stat.href}
                    className="mt-2.5 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                  >
                    {stat.linkLabel}
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
