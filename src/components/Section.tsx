import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, index, title, children }: SectionProps) {
  return (
    <section id={id} className="page scroll-mt-16">
      <div className="relative grid gap-6 py-14 sm:py-20 md:grid-cols-[11rem_1fr] md:gap-10">
        <span data-reveal="line" aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
        <h2 data-reveal className="eyebrow flex gap-3 md:sticky md:top-24 md:self-start md:pt-1">
          <span className="text-accent">{index}</span>
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
