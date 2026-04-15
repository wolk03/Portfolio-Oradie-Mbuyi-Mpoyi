import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Globe, Bot, Palette, Network, Zap, Package, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Développement Web & Mobile',
    description:
      'Applications web dynamiques et apps mobiles avec React Native. Interfaces modernes, performantes et orientées utilisateur.',
    tags: ['React', 'Node.js', 'PHP', 'React Native'],
    color: 'text-sky-400',
    iconBg: 'from-sky-500/20 to-sky-600/5',
    border: 'hover:border-sky-500/30',
    glowColor: 'rgba(56,189,248,0.08)',
  },
  {
    icon: Bot,
    title: 'Solutions IA & Chatbots',
    description:
      'Développement de chatbots intelligents, systèmes NLP, classification de données et modèles de Deep Learning personnalisés.',
    tags: ['NLP', 'Deep Learning', 'Chatbot', 'Python'],
    color: 'text-violet-400',
    iconBg: 'from-violet-500/20 to-violet-600/5',
    border: 'hover:border-violet-500/30',
    glowColor: 'rgba(167,139,250,0.08)',
  },
  {
    icon: Palette,
    title: 'Design Graphique & Branding',
    description:
      'Création d\'identités visuelles complètes : logos, affiches, UI/UX, contenu social media et montage vidéo HD.',
    tags: ['UI/UX', 'Logo', 'Vidéo', 'Social Media'],
    color: 'text-pink-400',
    iconBg: 'from-pink-500/20 to-pink-600/5',
    border: 'hover:border-pink-500/30',
    glowColor: 'rgba(244,114,182,0.08)',
  },
  {
    icon: Network,
    title: 'Réseaux & Sécurité',
    description:
      'Architecture réseau, configuration d\'équipements, CCTV, vidéosurveillance IP et systèmes DVR/NVR pour entreprises.',
    tags: ['Réseau', 'CCTV', 'Hikvision', 'IP'],
    color: 'text-emerald-400',
    iconBg: 'from-emerald-500/20 to-emerald-600/5',
    border: 'hover:border-emerald-500/30',
    glowColor: 'rgba(52,211,153,0.08)',
  },
  {
    icon: Zap,
    title: 'Automatisation des Systèmes',
    description:
      'Automatisation de processus métier, intégration d\'API, workflows intelligents et systèmes de traitement automatique.',
    tags: ['Automation', 'API', 'Workflow', 'Bot'],
    color: 'text-amber-400',
    iconBg: 'from-amber-500/20 to-amber-600/5',
    border: 'hover:border-amber-500/30',
    glowColor: 'rgba(251,191,36,0.08)',
  },
  {
    icon: Package,
    title: 'Solutions Digitales Complètes',
    description:
      'De l\'analyse des besoins au déploiement final, je prends en charge l\'intégralité de votre projet digital.',
    tags: ['Full-Stack', 'Conseil', 'Déploiement', '360°'],
    color: 'text-cyan-400',
    iconBg: 'from-cyan-500/20 to-cyan-600/5',
    border: 'hover:border-cyan-500/30',
    glowColor: 'rgba(34,211,238,0.08)',
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className={`text-center mb-16 animate-reveal ${isVisible ? 'visible' : ''}`}>
          <span className="neon-badge mb-4 inline-flex">SERVICES</span>
          <h2 className="section-title text-white mb-4">Ce que je propose</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Des solutions adaptées à vos besoins, qu'il s'agisse d'un site web, d'une IA, d'un design ou d'une infrastructure réseau.
          </p>
          <div className="section-divider w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const stagger = `stagger-${Math.min(i + 1, 6)}` as const;
            return (
              <div
                key={svc.title}
                className={`glass-card p-6 group cursor-pointer ${svc.border} animate-reveal ${stagger} ${isVisible ? 'visible' : ''}`}
                style={{ '--glow': svc.glowColor } as React.CSSProperties}
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${svc.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className={svc.color} />
                </div>

                <h3 className="font-heading font-semibold text-white text-lg mb-3 leading-tight">
                  {svc.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {svc.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {svc.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>

                <div className={`flex items-center gap-1 text-xs font-medium ${svc.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                  <span>En savoir plus</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
