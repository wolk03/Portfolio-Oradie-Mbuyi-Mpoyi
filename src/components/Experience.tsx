import Section from './Section';
import { delay } from '../hooks/useReveal';
import { education, experience } from '../data/profile';

const entries = [
  ...experience,
  { period: education.period, role: education.degree, org: education.school, place: 'Formation', points: [] },
];

export default function Experience() {
  return (
    <Section id="parcours" index="03" title="Parcours">
      <ol className="relative">
        <span
          data-reveal="line-y"
          aria-hidden="true"
          className="absolute bottom-2 left-[3px] top-2 hidden w-px bg-line sm:block"
        />
        {entries.map((e, i) => (
          <li
            key={e.org + e.role}
            data-reveal
            style={delay(i * 80)}
            className="group relative grid gap-2 pb-10 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:pl-8"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-1.5 hidden h-[7px] w-[7px] rounded-full border border-subtle bg-bg transition-colors duration-300 group-hover:border-accent group-hover:bg-accent sm:block"
            />
            <p className="font-mono text-xs text-subtle sm:pt-1">{e.period}</p>
            <div>
              <h3 className="font-medium">
                {e.role}, <span className="text-muted">{e.org}</span>
              </h3>
              {e.place && <p className="text-sm text-subtle">{e.place}</p>}
              {e.points.length > 0 && (
                <ul className="mt-2 max-w-[62ch] list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-muted marker:text-line">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
