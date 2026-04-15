import { Code2, Github, Linkedin, Twitter, Instagram, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { href: '#about', label: 'À propos' },
  { href: '#skills', label: 'Compétences' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#why', label: 'Pourquoi moi' },
  { href: '#contact', label: 'Contact' },
];

const socials = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden" style={{ background: '#030309' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-gradient-to-t from-violet-600/8 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-500 to-violet-600 flex items-center justify-center">
                <Code2 size={18} className="text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-white tracking-tight">
                Oradie<span className="gradient-text">.</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-5 max-w-xs">
              Innovating through Technology & Intelligence. Solutions digitales complètes pour entreprises et startups.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 glass rounded-lg border border-white/7 flex items-center justify-center text-slate-500 hover:text-sky-400 hover:border-sky-500/30 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-5">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-sky-400 transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-5">Services</h4>
            <ul className="space-y-3">
              {['Développement Web', 'Solutions IA', 'Design Graphique', 'Réseaux & Sécurité', 'Automatisation', 'Consulting'].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-slate-500 hover:text-sky-400 transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="section-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Oradie Mbuyi. Tous droits réservés.
          </p>
          <p className="text-xs text-slate-700 font-mono">
            Designed & Built with <span className="gradient-text">precision</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
