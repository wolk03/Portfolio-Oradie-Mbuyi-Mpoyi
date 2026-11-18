import { useEffect, useMemo, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Lightbox, { type LightboxItem } from '../components/Lightbox';
import { delay, useReveal } from '../hooks/useReveal';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  categoryLabels,
  fileUrl,
  listItems,
  previewUrl,
  youtubeId,
  type Category,
  type GalleryItem,
} from '../lib/gallery';

type Filter = 'tout' | Category;

const dateFormat = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' });

function formatDate(item: GalleryItem) {
  return item.taken_on ? dateFormat.format(new Date(item.taken_on)) : '';
}

function toLightbox(item: GalleryItem): LightboxItem {
  const meta = [categoryLabels[item.category], formatDate(item)].filter(Boolean).join(' · ');
  const caption = item.description ? `${item.title}. ${item.description}` : item.title;

  if (item.media_type === 'youtube') {
    const id = youtubeId(item.media_url ?? '');
    return { type: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`, alt: item.title, caption, meta };
  }
  return { type: item.media_type, src: fileUrl(item.media_path ?? ''), alt: item.title, caption, meta };
}

function Card({ item, index, onOpen }: { item: GalleryItem; index: number; onOpen: () => void }) {
  const isVideo = item.media_type !== 'image';

  return (
    <figure data-reveal style={delay((index % 6) * 60)} className="mb-4 break-inside-avoid">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ouvrir : ${item.title}`}
        className="group relative block w-full overflow-hidden rounded-md bg-line"
      >
        {item.media_type === 'video' ? (
          <video
            src={`${fileUrl(item.media_path ?? '')}#t=0.5`}
            muted
            playsInline
            preload="metadata"
            onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
            onMouseLeave={(e) => e.currentTarget.pause()}
            className="w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <img
            src={previewUrl(item)}
            alt={item.title}
            width={item.width ?? undefined}
            height={item.height ?? undefined}
            loading="lazy"
            decoding="async"
            className="w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
          />
        )}
        {isVideo && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white backdrop-blur">
            ▶ Vidéo
          </span>
        )}
      </button>
      <figcaption className="mt-2 flex items-baseline justify-between gap-3 text-sm">
        <span className="text-fg">{item.title}</span>
        <span className="shrink-0 text-xs text-subtle">{formatDate(item)}</span>
      </figcaption>
    </figure>
  );
}

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(isSupabaseConfigured ? 'loading' : 'error');
  const [filter, setFilter] = useState<Filter>('tout');
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Galerie | Oradie Mbuyi';
    if (!isSupabaseConfigured) return;
    listItems()
      .then((data) => {
        setItems(data);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  const visible = useMemo(
    () => (filter === 'tout' ? items : items.filter((i) => i.category === filter)),
    [items, filter]
  );
  const lightboxItems = useMemo(() => visible.map(toLightbox), [visible]);

  useReveal(`${status}-${filter}-${visible.length}`);

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: 'tout', label: 'Tout', count: items.length },
    ...(Object.keys(categoryLabels) as Category[]).map((c) => ({
      id: c,
      label: categoryLabels[c],
      count: items.filter((i) => i.category === c).length,
    })),
  ];

  return (
    <>
      <Header />
      <main className="page pb-20 pt-10 sm:pt-16">
        <a href="/" className="group mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Retour au portfolio
        </a>

        <p data-reveal className="eyebrow mb-5">
          Galerie
        </p>
        <h1 data-reveal style={delay(80)} className="max-w-[18ch] text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          Projets, activités et coulisses.
        </h1>
        <p data-reveal style={delay(160)} className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
          Photos et vidéos de mes projets, des événements auxquels je participe et du travail au quotidien.
        </p>

        <div
          data-reveal
          style={delay(240)}
          role="group"
          aria-label="Filtrer par catégorie"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-b border-line text-sm"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`relative -mb-px pb-3 transition-colors ${filter === f.id ? 'text-fg' : 'text-muted hover:text-fg'}`}
            >
              {f.label}
              {status === 'ready' && <span className="ml-1.5 font-mono text-xs text-subtle">{f.count}</span>}
              <span
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-fg transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                  filter === f.id ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mt-10">
          {status === 'loading' && (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3" aria-label="Chargement">
              {[260, 340, 220, 300, 240, 320].map((h, i) => (
                <div key={i} className="mb-4 animate-pulse rounded-md bg-line" style={{ height: h }} />
              ))}
            </div>
          )}

          {status === 'error' && (
            <p className="text-muted">La galerie n'a pas pu être chargée. Réessayez dans un instant.</p>
          )}

          {status === 'ready' && visible.length === 0 && (
            <p className="text-muted">Rien de publié dans cette catégorie pour l'instant.</p>
          )}

          {status === 'ready' && visible.length > 0 && (
            <div key={filter} className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {visible.map((item, i) => (
                <Card key={item.id} item={item} index={i} onOpen={() => setOpen(i)} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />

      <Lightbox items={lightboxItems} index={open} onChange={setOpen} />
    </>
  );
}
