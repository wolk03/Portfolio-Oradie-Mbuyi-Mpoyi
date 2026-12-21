import { useState } from 'react';
import Section from './Section';
import { delay } from '../hooks/useReveal';
import { supabase } from '../lib/supabase';
import { links, profile } from '../data/profile';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const emptyForm: FormData = { name: '', email: '', subject: '', message: '' };

const field =
  'mt-1.5 w-full rounded-md border border-line bg-transparent px-3 py-2.5 text-[15px] placeholder:text-subtle focus:border-fg focus:outline-none';

export default function Contact() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  // Anti-spam : champ invisible que seuls les robots remplissent, et délai minimum avant l'envoi
  const [trap, setTrap] = useState('');
  const [openedAt] = useState(() => Date.now());

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (trap || Date.now() - openedAt < 3000) {
      // On fait comme si tout s'était bien passé, sans rien enregistrer
      setStatus('success');
      setForm(emptyForm);
      return;
    }
    setStatus('loading');
    const { error } = await supabase.from('contact_messages').insert([form]);

    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setForm(emptyForm);
    }
  };

  return (
    <Section id="contact" index="05" title="Contact">
      <div className="grid gap-12 lg:grid-cols-2">
        <div data-reveal>
          <img
            src="/images/portrait.jpg"
            alt={`Portrait de ${profile.name}`}
            width={720}
            height={1080}
            loading="lazy"
            className="mb-6 h-24 w-24 rounded-full object-cover object-[50%_38%]"
          />
          <p className="max-w-[40ch] text-lg leading-relaxed text-muted">
            Ouvert aux postes, aux missions freelance et aux collaborations. Le plus simple est de m'écrire
            directement.
          </p>
          <a
            href={`mailto:${links.email}`}
            className="group mt-5 inline-flex items-baseline gap-2 break-all text-xl font-medium sm:text-2xl"
          >
            <span className="link">{links.email}</span>
            <span
              aria-hidden="true"
              className="inline-block text-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1"
            >
              ↗
            </span>
          </a>
          <ul className="mt-6 space-y-1.5 text-[15px] text-muted">
            <li>
              WhatsApp :{' '}
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="link text-fg">
                +243 842 488 528
              </a>
            </li>
            <li>
              LinkedIn :{' '}
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="link text-fg">
                Oradie Mbuyi
              </a>
            </li>
            <li>
              GitHub :{' '}
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="link text-fg">
                {links.github.replace('https://github.com/', '@')}
              </a>
            </li>
          </ul>
        </div>

        <form data-reveal style={delay(120)} onSubmit={handleSubmit} className="space-y-4">
          <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            Site web
            <input name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-muted">
              Nom
              <input name="name" value={form.name} onChange={handleChange} required maxLength={200} autoComplete="name" className={field} />
            </label>
            <label className="block text-sm text-muted">
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                maxLength={320}
                autoComplete="email"
                className={field}
              />
            </label>
          </div>
          <label className="block text-sm text-muted">
            Sujet <span className="text-subtle">(facultatif)</span>
            <input name="subject" value={form.subject} onChange={handleChange} maxLength={300} className={field} />
          </label>
          <label className="block text-sm text-muted">
            Message
            <textarea name="message" value={form.message} onChange={handleChange} required maxLength={5000} rows={5} className={`${field} resize-y`} />
          </label>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-md bg-fg px-5 py-2.5 text-[15px] font-medium text-bg transition-transform active:scale-[0.97] disabled:opacity-50"
            >
              {status === 'loading' ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-bg/30 border-t-bg" />
                  Envoi…
                </>
              ) : (
                <>
                  Envoyer
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1"
                  >
                    →
                  </span>
                </>
              )}
            </button>
            <p aria-live="polite" className="text-sm">
              {status === 'success' && <span className="text-muted">Merci, votre message est bien parti.</span>}
              {status === 'error' && (
                <span className="text-muted">
                  L'envoi n'a pas marché. Écrivez-moi plutôt à{' '}
                  <a href={`mailto:${links.email}`} className="link text-fg">
                    {links.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
