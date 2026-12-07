export interface StatItem {
  value: string;
  label: string;
}

interface StatsStripProps {
  stats: StatItem[];
}

export function StatsStrip({ stats }: StatsStripProps) {
  return (
    <section
      aria-label="Group Key Figures"
      className="border-b border-border-subtle bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border-subtle bg-white p-5 sm:p-6"
            >
              <dt className="text-xs font-medium text-muted sm:text-[13px]">
                {stat.label}
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight text-purple-brand sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
