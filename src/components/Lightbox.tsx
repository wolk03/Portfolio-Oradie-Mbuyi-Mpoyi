import { useEffect, useRef } from 'react';

export interface LightboxItem {
  type: 'image' | 'video' | 'youtube';
  src: string;
  alt: string;
  caption?: string;
  meta?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
}

export default function Lightbox({ items, index, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = items.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onChange((index + 1) % count);
      if (e.key === 'ArrowLeft') onChange((index - 1 + count) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, count, onChange]);

  const current = index !== null ? items[index] : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      className="lightbox m-auto max-h-[92vh] w-auto max-w-[min(92vw,1100px)] bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      {current && index !== null && (
        <figure key={current.src} className="lightbox-content">
          {current.type === 'image' && (
            <img src={current.src} alt={current.alt} className="max-h-[80vh] w-auto rounded-md object-contain" />
          )}
          {current.type === 'video' && (
            <video src={current.src} controls autoPlay playsInline className="max-h-[80vh] w-auto rounded-md" />
          )}
          {current.type === 'youtube' && (
            <div className="aspect-video w-[min(92vw,1100px)]">
              <iframe
                src={current.src}
                title={current.alt}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full rounded-md"
              />
            </div>
          )}

          <figcaption className="mt-3 flex items-start justify-between gap-4 text-sm text-white/85">
            <span>
              {current.caption}
              {current.meta && <span className="block text-white/55">{current.meta}</span>}
            </span>
            <span className="flex shrink-0 items-center gap-1">
              {count > 1 && (
                <>
                  <span className="mr-2 font-mono text-xs text-white/55">
                    {index + 1} / {count}
                  </span>
                  <button
                    type="button"
                    aria-label="Précédent"
                    onClick={() => onChange((index - 1 + count) % count)}
                    className="h-10 w-10 rounded-full transition-colors hover:bg-white/10"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Suivant"
                    onClick={() => onChange((index + 1) % count)}
                    className="h-10 w-10 rounded-full transition-colors hover:bg-white/10"
                  >
                    →
                  </button>
                </>
              )}
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => onChange(null)}
                className="h-10 w-10 rounded-full transition-colors hover:bg-white/10"
              >
                ✕
              </button>
            </span>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}
