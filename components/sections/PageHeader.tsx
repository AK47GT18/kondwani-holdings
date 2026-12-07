interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-border-subtle bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-purple-brand"
          />
          <span>{eyebrow}</span>
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-medium leading-[1.12] tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
