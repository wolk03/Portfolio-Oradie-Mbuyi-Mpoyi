import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ExternalLink, Github, Smartphone, Bot, MessageSquare, Network, Palette, Globe } from 'lucide-react';

type Category = 'Tous' | 'IA' | 'Web' | 'Design' | 'Réseau';

interface Project {
  title: string;
  description: string;
  image: string;
  category: Category;
  tags: string[];
  icon: React.ElementType;
  color: string;
  gradient: string;
}

const projects: Project[] = [
  {
    title: 'Application Mobile Banking',
    description: 'App mobile complète avec authentification, tableau de bord et gestion de transactions en temps réel.',
    image: 'https://images.pexels.com/photos/6802042/pexels-photo-6802042.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Web',
    tags: ['React Native', 'Node.js', 'MySQL'],
    icon: Smartphone,
    color: 'text-sky-400',
    gradient: 'from-sky-500/20 to-transparent',
  },
  {
    title: 'Chatbot IA Intelligent',
    description: 'Bot IA avec NLP capable de comprendre, classifier et répondre automatiquement aux messages clients.',
    image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'IA',
    tags: ['Python', 'NLP', 'Deep Learning'],
    icon: Bot,
    color: 'text-violet-400',
    gradient: 'from-violet-500/20 to-transparent',
  },
  {
    title: 'Système de Messagerie',
    description: 'Plateforme de messagerie temps réel avec gestion des utilisateurs, rôles et historique complet.',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Web',
    tags: ['PHP', 'MySQL', 'WebSocket', 'JS'],
    icon: MessageSquare,
    color: 'text-cyan-400',
    gradient: 'from-cyan-500/20 to-transparent',
  },
  {
    title: 'Installation Réseau Campus',
    description: 'Conception et déploiement d\'une infrastructure réseau complète pour un campus universitaire.',
    image: 'https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Réseau',
    tags: ['Cisco', 'IP', 'Switches', 'VLAN'],
    icon: Network,
    color: 'text-emerald-400',
    gradient: 'from-emerald-500/20 to-transparent',
  },
  {
    title: 'Branding & Identité Visuelle',
    description: 'Création d\'une identité visuelle complète pour une startup tech — logo, charte, social media.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Design',
    tags: ['Logo', 'UI/UX', 'Figma', 'Branding'],
    icon: Palette,
    color: 'text-pink-400',
    gradient: 'from-pink-500/20 to-transparent',
  },
  {
    title: 'Plateforme E-commerce',
    description: 'Boutique en ligne avec gestion de produits, panier, paiements et tableau de bord admin complet.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Web',
    tags: ['PHP', 'MySQL', 'JS', 'CSS3'],
    icon: Globe,
    color: 'text-amber-400',
    gradient: 'from-amber-500/20 to-transparent',
  },
];

const categories: Category[] = ['Tous', 'IA', 'Web', 'Design', 'Réseau'];

export default function Portfolio() {
  const { ref, isVisible } = useScrollAnimation();
  const [active, setActive] = useState<Category>('Tous');

  const filtered = active === 'Tous' ? projects : projects.filter((p) => p.category === active);

  return (
    <section
      id="portfolio"
      className="py-24 md:py-32 relative"
      style={{ background: 'linear-gradient(180deg, #05050f 0%, #070712 50%, #05050f 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className={`text-center mb-12 animate-reveal ${isVisible ? 'visible' : ''}`}>
          <span className="neon-badge mb-4 inline-flex">PORTFOLIO</span>
          <h2 className="section-title text-white mb-4">Mes Réalisations</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Une sélection de projets représentatifs illustrant mon expertise technique et créative.
          </p>
          <div className="section-divider w-32 mx-auto mt-6" />
        </div>

        <div className={`flex flex-wrap justify-center gap-2 mb-10 animate-reveal stagger-2 ${isVisible ? 'visible' : ''}`}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                active === cat
                  ? 'bg-gradient-to-r from-sky-500/20 to-violet-500/20 border-sky-500/40 text-sky-300'
                  : 'bg-transparent border-white/8 text-slate-500 hover:text-slate-300 hover:border-white/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                className={`group glass-card overflow-hidden animate-reveal stagger-${Math.min(i + 1, 6)} ${isVisible ? 'visible' : ''}`}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} via-black/20 to-transparent`} />
                  <div className="absolute top-4 left-4">
                    <div className="glass rounded-xl p-2 border border-white/10">
                      <Icon size={16} className={project.color} />
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="glass p-3 rounded-xl border border-white/20 hover:border-sky-400/50 text-white hover:text-sky-400 transition-colors">
                      <ExternalLink size={16} />
                    </button>
                    <button className="glass p-3 rounded-xl border border-white/20 hover:border-violet-400/50 text-white hover:text-violet-400 transition-colors">
                      <Github size={16} />
                    </button>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-heading font-semibold text-white text-base leading-tight">
                      {project.title}
                    </h3>
                    <span className={`text-xs font-mono ${project.color} bg-current/10 px-2 py-0.5 rounded-full`} style={{ backgroundColor: 'rgba(56,189,248,0.08)' }}>
                      {project.category}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
