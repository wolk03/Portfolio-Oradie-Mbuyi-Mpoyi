import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { supabase } from '../lib/supabase';
import {
  Send, MessageCircle, Mail, MapPin, CheckCircle, AlertCircle,
  Github, Linkedin, Twitter, Instagram
} from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'ntita@exemple.com', color: 'text-sky-400' },
  { icon: MapPin, label: 'Localisation', value: 'République Démocratique du Congo', color: 'text-violet-400' },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Disponible pour discussion', color: 'text-emerald-400' },
];

const socials = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState<FormData>({ name: 'Rubain Ntita', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('loading');

    const { error } = await supabase.from('contact_messages').insert([form]);

    if (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    } else {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const inputClass = `w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-sky-500/50 focus:bg-white/5 transition-all duration-200`;

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #05050f 0%, #080814 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-violet-600/6 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className={`text-center mb-16 animate-reveal ${isVisible ? 'visible' : ''}`}>
          <span className="neon-badge mb-4 inline-flex">CONTACT</span>
          <h2 className="section-title text-white mb-4">Travaillons ensemble</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Un projet en tête ? Une question ? N'hésitez pas à me contacter. Je réponds dans les 24h.
          </p>
          <div className="section-divider w-32 mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className={`lg:col-span-2 space-y-6 animate-reveal stagger-2 ${isVisible ? 'visible' : ''}`}>
            <div>
              <h3 className="font-heading font-semibold text-white text-xl mb-2">
                Disponible pour vos projets
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Que vous ayez besoin d'un site web, d'une solution IA, d'un design ou d'une infrastructure réseau — je suis là pour vous.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="glass-card p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/3 border border-white/8 flex items-center justify-center shrink-0">
                    <Icon size={18} className={color} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 mb-0.5">{label}</div>
                    <div className="text-sm text-slate-300">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/243000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 w-full justify-center py-3 px-6 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 hover:bg-emerald-500/15 hover:border-emerald-500/40 transition-all duration-200 font-medium text-sm"
            >
              <MessageCircle size={18} />
              Contacter sur WhatsApp
            </a>

            <div>
              <p className="text-xs text-slate-600 mb-3 uppercase tracking-widest">Réseaux sociaux</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 glass rounded-xl border border-white/8 flex items-center justify-center text-slate-500 hover:text-sky-400 hover:border-sky-500/30 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className={`lg:col-span-3 animate-reveal stagger-3 ${isVisible ? 'visible' : ''}`}>
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs text-slate-500 mb-2">Nom complet *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-2">Sujet</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Projet web, chatbot, design..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-2">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre projet ou votre besoin..."
                  required
                  rows={5}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
                  <CheckCircle size={18} />
                  Message envoyé ! Je vous répondrai dans les 24h.
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  <AlertCircle size={18} />
                  Une erreur s'est produite. Veuillez réessayer.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Envoyer le message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
