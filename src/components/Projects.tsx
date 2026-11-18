import Section from './Section';
import { delay } from '../hooks/useReveal';
import { projects } from '../data/profile';

export default function Projects() {
  return (
    <Section id="projets" index="01" title="Projets">
      <ol>
        {projects.map((p, i) => (
          <li
            key={p.title}
            data-reveal
            style={delay(i * 60)}
            className="group relative grid gap-3 border-b border-line py-8 first:pt-2 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 inset-y-2 -z-10 rounded-lg bg-fg/[0.035] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="text-sm text-subtle">
              <p className="font-mono text-xs transition-colors duration-300 group-hover:text-accent">
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mt-1">{p.kind}</p>
              {p.period && <p className="font-mono text-xs">{p.period}</p>}
            </div>

            <div>
              {p.image && (
                <figure className="mb-6 overflow-hidden rounded-md bg-line">
                  <img
                    src={p.image.src}
                    alt={p.image.alt}
                    width={p.image.width}
                    height={p.image.height}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: p.image.focus }}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                  />
                </figure>
              )}
              <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl font-medium tracking-tight">
                <span className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </span>
                {p.status && (
                  <span className="rounded-full border border-line px-2 py-0.5 text-xs font-normal text-subtle">
                    {p.status}
                  </span>
                )}
              </h3>

              <p className="mt-2 max-w-[62ch] leading-relaxed text-muted">{p.summary}</p>

              {p.details.length > 0 && (
                <ul className="mt-3 max-w-[62ch] list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-muted marker:text-line">
                  {p.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-subtle transition-colors duration-300 group-hover:border-fg/20 group-hover:text-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block text-sm">
                  Code source
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
