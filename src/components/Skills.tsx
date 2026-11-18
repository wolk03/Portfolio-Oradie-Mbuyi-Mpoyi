import Section from './Section';
import { delay } from '../hooks/useReveal';
import { languages, skills } from '../data/profile';

export default function Skills() {
  return (
    <Section id="competences" index="04" title="Compétences">
      <dl>
        {[...skills, { label: 'Langues', items: languages }].map((s, i) => (
          <div
            key={s.label}
            data-reveal
            style={delay(i * 50)}
            className="group grid gap-1 border-b border-line py-3.5 first:border-t sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <dt className="text-sm text-subtle transition-colors duration-300 group-hover:text-accent">{s.label}</dt>
            <dd className="text-[15px] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1.5">
              {s.items.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
