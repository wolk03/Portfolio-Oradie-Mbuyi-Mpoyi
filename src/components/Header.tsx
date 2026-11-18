import { useEffect, useState } from 'react';
import { links, profile } from '../data/profile';

const nav = [
  { id: 'projets', href: '/#projets', label: 'Projets', hideOnMobile: true },
  { id: 'galerie', href: '/galerie', label: 'Galerie' },
  { id: 'parcours', href: '/#parcours', label: 'Parcours', hideOnMobile: true },
  { id: 'contact', href: '/#contact', label: 'Contact' },
];

// `overlay` : le header est posé sur la bannière sombre de l'accueil
export default function Header({ overlay = false }: { overlay?: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(
    window.location.pathname.startsWith('/galerie') ? 'galerie' : ''
  );

  // Se cache quand on descend, réapparaît dès qu'on remonte
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // Au-dessus de la bannière, le header reste transparent avec un texte clair
      setScrolled(overlay ? y > window.innerHeight * 0.6 : y > 8);
      setHidden(y > lastY && y > 160);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overlay]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b text-fg transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
        hidden ? '-translate-y-full' : ''
      } ${
        overlay && !scrolled
          ? 'on-dark border-transparent'
          : scrolled
            ? 'border-line bg-bg/80 backdrop-blur-md'
            : 'border-transparent'
      }`}
    >
      <div className="page flex h-16 items-center justify-between">
        <a href="/" className="group font-medium tracking-tight">
          {profile.name}
          <span className="ml-1 inline-block text-accent transition-transform duration-300 group-hover:rotate-90">+</span>
        </a>
        <nav aria-label="Navigation principale">
          <ul className="flex items-center gap-5 text-sm sm:gap-7">
            {nav.map((item) => (
              <li key={item.id} className={item.hideOnMobile ? 'hidden sm:block' : undefined}>
                <a
                  href={item.href}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`relative py-1 transition-colors ${active === item.id ? 'text-fg' : 'text-muted hover:text-fg'}`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                      active === item.id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
            <li>
              <a
                href={links.cv}
                download
                className="group inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 transition-colors hover:border-fg hover:bg-fg hover:text-bg"
              >
                CV
                <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
