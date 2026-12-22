import { useEffect, useRef } from 'react';
import { delay } from '../hooks/useReveal';
import { links, profile } from '../data/profile';

const headline = "Je conçois et développe des logiciels, de l'analyse des besoins à la mise en production.";

const contactLinks = [
  { label: 'Email', href: `mailto:${links.email}` },
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'CV (PDF)', href: links.cv },
];

// Le fond descend un peu moins vite que la page (parallaxe légère)
function useParallax() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        if (ref.current) ref.current.style.transform = `translate3d(0, ${y * 0.3}px, 0)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return ref;
}

export default function Intro() {
  const words = headline.split(' ');
  const bgRef = useParallax();

  return (
    <section className="on-dark relative -mt-16 flex min-h-[88svh] items-end overflow-hidden bg-[#0e1013] text-fg">
      {/* Mobile / tablette : photo en fond sur toute la bannière, visage en haut, texte en bas sur un fondu.
          Écran large : photo sur la partie droite, le texte à gauche ne cache pas le visage. */}
      <div className="absolute inset-x-0 top-0 h-[78svh] overflow-hidden sm:h-[85svh] lg:inset-y-0 lg:left-[44%] lg:h-auto">
        <div ref={bgRef} aria-hidden="true" className="absolute inset-0 will-change-transform">
          <img
            data-reveal="zoom"
            src="/images/diagia-poste.jpg"
            alt=""
            width={1080}
            height={720}
            {...{ fetchpriority: 'high' }}
            className="h-full w-full object-cover object-[52%_30%] lg:object-[40%_35%]"
          />
        </div>
        {/* Écran large : fondu du bord gauche de la photo vers le fond */}
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-[#0e1013] to-transparent lg:block" />
        {/* Mobile : lisibilité du menu en haut, fondu vers le texte en bas */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent lg:hidden" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-[#0e1013] via-[#0e1013]/75 to-transparent lg:hidden"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-gradient-to-r from-black/50 via-black/20 to-transparent lg:block"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-black/60 to-transparent lg:block" />

      <div className="page relative w-full pb-14 pt-[46svh] sm:pb-24 sm:pt-[52svh] lg:pt-40">
        <p data-reveal className="eyebrow mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span>
            {profile.role} · {profile.city}, {profile.country}
          </span>
          <span className="inline-flex items-center gap-2 normal-case tracking-normal text-muted">
            <span className="dot-live relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
            disponible
          </span>
        </p>

        <h1
          data-reveal="words"
          aria-label={headline}
          className="max-w-[20ch] text-[2.1rem] font-medium leading-[1.12] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
        >
          {words.map((w, i) => (
            <span key={i} aria-hidden="true">
              <span className="word">
                <span style={delay(300 + i * 45)}>{w}</span>
              </span>{' '}
            </span>
          ))}
        </h1>

        <p data-reveal style={delay(850)} className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">
          Je travaille surtout en TypeScript, Python et Java. Mon projet le plus abouti,{' '}
          <a href="#projets" className="link text-fg">
            DiagIA
          </a>
          , utilise le deep learning pour aider au diagnostic sur des radiographies thoraciques. En parallèle, je
          m'occupe du réseau et du support informatique à l'Université Protestante de Lubumbashi.
        </p>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {contactLinks.map((l, i) => (
            <li key={l.label} data-reveal style={delay(980 + i * 70)}>
              <a
                href={l.href}
                className="link"
                {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
