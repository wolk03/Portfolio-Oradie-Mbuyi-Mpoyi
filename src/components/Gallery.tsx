import { useState } from 'react';
import Section from './Section';
import Lightbox from './Lightbox';
import { delay } from '../hooks/useReveal';
import { gallery } from '../data/profile';

// Grille 6 colonnes : largeur de chaque photo dans l'ordre de la liste
const spans = ['sm:col-span-2', 'sm:col-span-4', 'sm:col-span-3', 'sm:col-span-3'];

const items = gallery.map((p) => ({ type: 'image' as const, src: p.src, alt: p.alt, caption: p.caption }));

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section id="images" index="02" title="En images">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-6">
        {gallery.map((photo, i) => (
          <figure key={photo.src} data-reveal style={delay(i * 70)} className={spans[i] ?? 'sm:col-span-3'}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Agrandir : ${photo.caption ?? photo.alt}`}
              className="group block w-full overflow-hidden rounded-md bg-line"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: photo.focus }}
                className="h-64 w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04] sm:h-80"
              />
            </button>
            {photo.caption && <figcaption className="mt-2 text-sm text-subtle">{photo.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <a data-reveal href="/galerie" className="group mt-8 inline-flex items-center gap-2 text-[15px]">
        <span className="link">Voir toute la galerie</span>
        <span
          aria-hidden="true"
          className="text-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1"
        >
          →
        </span>
      </a>

      <Lightbox items={items} index={open} onChange={setOpen} />
    </Section>
  );
}
