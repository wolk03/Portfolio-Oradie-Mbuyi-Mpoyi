import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  categoryLabels,
  deleteItem,
  listItems,
  previewUrl,
  publishFile,
  publishYoutube,
  setPublished,
  type Category,
  type GalleryItem,
} from '../lib/gallery';
import { deleteMessage, listMessages, setRead, type StoredMessage } from '../lib/messages';

const field =
  'mt-1.5 w-full rounded-md border border-line bg-transparent px-3 py-2.5 text-[15px] placeholder:text-subtle focus:border-fg focus:outline-none';
const button =
  'inline-flex items-center gap-2 rounded-md bg-fg px-5 py-2.5 text-[15px] font-medium text-bg transition-transform active:scale-[0.97] disabled:opacity-50';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError('Email ou mot de passe incorrect.');
    setLoading(false);
  };

  return (
    <form onSubmit={submit} className="max-w-sm space-y-4">
      <label className="block text-sm text-muted">
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className={field} />
      </label>
      <label className="block text-sm text-muted">
        Mot de passe
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
          className={field}
        />
      </label>
      <button type="submit" disabled={loading} className={button}>
        {loading ? 'Connexion…' : 'Se connecter'}
      </button>
      {error && <p className="text-sm text-muted">{error}</p>}
    </form>
  );
}

function UploadForm({ onDone }: { onDone: () => void }) {
  const [source, setSource] = useState<'file' | 'youtube'>('file');
  const [files, setFiles] = useState<File[]>([]);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('activite');
  const [takenOn, setTakenOn] = useState('');
  const [published, setPub] = useState(true);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');

  const reset = () => {
    setFiles([]);
    setUrl('');
    setTitle('');
    setDescription('');
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const meta = { title, description, category, taken_on: takenOn || null, published };

    try {
      if (source === 'youtube') {
        setProgress('Publication…');
        await publishYoutube(url, meta);
      } else {
        // Plusieurs fichiers : même titre, numérotés s'il y en a plus d'un
        for (const [i, file] of files.entries()) {
          setProgress(`Envoi ${i + 1} / ${files.length}…`);
          const t = files.length > 1 ? `${title} (${i + 1})` : title;
          await publishFile(file, { ...meta, title: t });
        }
      }
      reset();
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "L'envoi a échoué.");
    } finally {
      setProgress('');
    }
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <div role="group" aria-label="Type de média" className="flex gap-6 border-b border-line text-sm">
        {(['file', 'youtube'] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={source === s}
            onClick={() => setSource(s)}
            className={`-mb-px border-b pb-3 transition-colors ${source === s ? 'border-fg text-fg' : 'border-transparent text-muted hover:text-fg'}`}
          >
            {s === 'file' ? 'Photo ou vidéo' : 'Lien YouTube'}
          </button>
        ))}
      </div>

      {source === 'file' ? (
        <label className="block text-sm text-muted">
          Fichiers <span className="text-subtle">(JPG, PNG, WebP, MP4, WebM · 50 Mo max par fichier)</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
            multiple
            required
            onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
            className={`${field} file:mr-3 file:rounded file:border-0 file:bg-fg file:px-3 file:py-1 file:text-bg`}
          />
          {files.length > 1 && <span className="mt-1 block text-subtle">{files.length} fichiers sélectionnés</span>}
        </label>
      ) : (
        <label className="block text-sm text-muted">
          Lien de la vidéo
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            placeholder="https://www.youtube.com/watch?v=…"
            className={field}
          />
        </label>
      )}

      <label className="block text-sm text-muted">
        Titre
        <input value={title} onChange={(e) => setTitle(e.target.value)} required className={field} />
      </label>

      <label className="block text-sm text-muted">
        Description <span className="text-subtle">(facultatif)</span>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={`${field} resize-y`} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-muted">
          Catégorie
          <select value={category} onChange={(e) => setCategory(e.target.value as Category)} className={field}>
            {(Object.keys(categoryLabels) as Category[]).map((c) => (
              <option key={c} value={c}>
                {categoryLabels[c]}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-muted">
          Date <span className="text-subtle">(facultatif)</span>
          <input type="date" value={takenOn} onChange={(e) => setTakenOn(e.target.value)} className={field} />
        </label>
      </div>

      <label className="flex items-center gap-2.5 text-sm text-muted">
        <input type="checkbox" checked={published} onChange={(e) => setPub(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--accent))]" />
        Publier tout de suite (sinon, enregistré en brouillon)
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={Boolean(progress)} className={button}>
          {progress || 'Publier'}
        </button>
        {error && <p className="text-sm text-muted">{error}</p>}
      </div>
    </form>
  );
}

function ItemRow({ item, onChange }: { item: GalleryItem; onChange: () => void }) {
  const [busy, setBusy] = useState(false);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
      onChange();
    } finally {
      setBusy(false);
    }
  };

  return (
    <li className={`flex items-center gap-4 py-3 ${busy ? 'opacity-50' : ''}`}>
      {item.media_type === 'video' ? (
        <video src={previewUrl(item)} muted preload="metadata" className="h-14 w-20 shrink-0 rounded bg-line object-cover" />
      ) : (
        <img src={previewUrl(item)} alt="" loading="lazy" className="h-14 w-20 shrink-0 rounded bg-line object-cover" />
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px]">{item.title}</p>
        <p className="text-xs text-subtle">
          {categoryLabels[item.category]} · {item.media_type}
          {item.taken_on && ` · ${item.taken_on}`}
          {!item.published && ' · brouillon'}
        </p>
      </div>
      <button
        type="button"
        disabled={busy}
        onClick={() => run(() => setPublished(item.id, !item.published))}
        className="text-sm text-muted transition-colors hover:text-fg"
      >
        {item.published ? 'Masquer' : 'Publier'}
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => window.confirm(`Supprimer « ${item.title} » ?`) && run(() => deleteItem(item))}
        className="text-sm text-muted transition-colors hover:text-fg"
      >
        Supprimer
      </button>
    </li>
  );
}

const dateTime = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });

function MessageRow({ msg, onChange }: { msg: StoredMessage; onChange: () => void }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
      onChange();
    } finally {
      setBusy(false);
    }
  };

  const toggle = () => {
    setOpen((o) => !o);
    if (!open && !msg.read) run(() => setRead(msg.id, true));
  };

  const reply = `mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject || 'votre message'}`)}`;

  return (
    <li className={`py-3 ${busy ? 'opacity-50' : ''}`}>
      <button type="button" onClick={toggle} aria-expanded={open} className="flex w-full items-baseline gap-3 text-left">
        <span
          aria-label={msg.read ? undefined : 'non lu'}
          className={`h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full ${msg.read ? 'bg-transparent' : 'bg-accent'}`}
        />
        <span className={`min-w-0 flex-1 truncate text-[15px] ${msg.read ? 'text-muted' : 'font-medium'}`}>
          {msg.name} — {msg.subject || msg.message}
        </span>
        <span className="shrink-0 text-xs text-subtle">{dateTime.format(new Date(msg.created_at))}</span>
      </button>

      {open && (
        <div className="mt-3 pl-[18px]">
          <p className="text-sm text-subtle">{msg.email}</p>
          <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed">{msg.message}</p>
          <div className="mt-3 flex gap-5 text-sm">
            <a href={reply} className="link">
              Répondre
            </a>
            <button type="button" disabled={busy} onClick={() => run(() => setRead(msg.id, false))} className="text-muted hover:text-fg">
              Marquer non lu
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => window.confirm(`Supprimer le message de ${msg.name} ?`) && run(() => deleteMessage(msg.id))}
              className="text-muted hover:text-fg"
            >
              Supprimer
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [items, setItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    document.title = 'Admin | Oradie Mbuyi';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => {
      data.subscription.unsubscribe();
      robots.remove();
    };
  }, []);

  const [tab, setTab] = useState<'messages' | 'galerie'>('messages');
  const [messages, setMessages] = useState<StoredMessage[]>([]);

  const refresh = useCallback(() => {
    listItems({ includeDrafts: true }).then(setItems).catch(() => setItems([]));
  }, []);

  const refreshMessages = useCallback(() => {
    listMessages().then(setMessages).catch(() => setMessages([]));
  }, []);

  useEffect(() => {
    if (session) {
      refresh();
      refreshMessages();
    }
  }, [session, refresh, refreshMessages]);

  const unread = messages.filter((m) => !m.read).length;

  return (
    <main className="page max-w-3xl py-12">
      <div className="mb-10 flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Administration</p>
          <h1 className="text-3xl font-medium tracking-tight">{tab === 'messages' ? 'Messages' : 'Galerie'}</h1>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <a href="/galerie" className="link">
            Voir la galerie
          </a>
          {session && (
            <button type="button" onClick={() => supabase.auth.signOut()} className="text-muted hover:text-fg">
              Déconnexion
            </button>
          )}
        </div>
      </div>

      {!isSupabaseConfigured && (
        <p className="text-muted">
          Supabase n'est pas configuré : ajoutez <code className="font-mono text-sm">VITE_SUPABASE_URL</code> et{' '}
          <code className="font-mono text-sm">VITE_SUPABASE_ANON_KEY</code> dans le fichier <code>.env</code>.
        </p>
      )}

      {isSupabaseConfigured && ready && !session && <Login />}

      {session && (
        <div role="group" aria-label="Rubrique" className="mb-10 flex gap-6 border-b border-line text-sm">
          {(['messages', 'galerie'] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={`-mb-px border-b pb-3 transition-colors ${tab === t ? 'border-fg text-fg' : 'border-transparent text-muted hover:text-fg'}`}
            >
              {t === 'messages' ? 'Messages' : 'Galerie'}
              {t === 'messages' && unread > 0 && (
                <span className="ml-1.5 rounded-full bg-accent px-1.5 py-0.5 font-mono text-[11px] text-bg">{unread}</span>
              )}
            </button>
          ))}
        </div>
      )}

      {session && tab === 'messages' && (
        <section>
          <h2 className="eyebrow mb-3">Messages reçus ({messages.length})</h2>
          {messages.length === 0 ? (
            <p className="text-muted">Aucun message pour l'instant.</p>
          ) : (
            <ul className="divide-y divide-line border-y border-line">
              {messages.map((m) => (
                <MessageRow key={m.id} msg={m} onChange={refreshMessages} />
              ))}
            </ul>
          )}
        </section>
      )}

      {session && tab === 'galerie' && (
        <div className="space-y-14">
          <section>
            <h2 className="eyebrow mb-5">Nouvelle publication</h2>
            <UploadForm onDone={refresh} />
          </section>

          <section>
            <h2 className="eyebrow mb-3">Publications ({items.length})</h2>
            {items.length === 0 ? (
              <p className="text-muted">Aucune publication pour l'instant.</p>
            ) : (
              <ul className="divide-y divide-line border-y border-line">
                {items.map((item) => (
                  <ItemRow key={item.id} item={item} onChange={refresh} />
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
