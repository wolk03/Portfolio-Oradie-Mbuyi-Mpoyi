import { useScrollAnimation } from '../hooks/useScrollAnimation';
import {
  Palette, Code2, Brain, GitBranch, Network, Database,
  BarChart3, Heart, Figma, Monitor, Cpu, Server, Shield,
  MessageSquare, Layers, Camera
} from 'lucide-react';

interface SkillCategory {
  icon: React.ElementType;
  title: string;
  color: string;
  borderColor: string;
  iconBg: string;
  skills: string[];
}

const categories: SkillCategory[] = [
  {
    icon: Palette,
    title: 'Design & Multimédia',
    color: 'text-pink-400',
    borderColor: 'hover:border-pink-500/30',
    iconBg: 'bg-pink-500/10',
    skills: [
      'Conception graphique (affiches, logos)',
      'UI/UX Design (web & mobile)',
      'Contenus réseaux sociaux',
      'Montage vidéo HD',
      'Vidéos promotionnelles',
      'Motion design & effets',
    ],
  },
  {
    icon: Code2,
    title: 'Développement Web',
    color: 'text-sky-400',
    borderColor: 'hover:border-sky-500/30',
    iconBg: 'bg-sky-500/10',
    skills: [
      'HTML / CSS / JavaScript',
      'PHP & développement dynamique',
      'React Native (mobile)',
      'Node.js (backend)',
      'API REST',
      'Auth & gestion utilisateurs',
    ],
  },
  {
    icon: Brain,
    title: 'Intelligence Artificielle',
    color: 'text-violet-400',
    borderColor: 'hover:border-violet-500/30',
    iconBg: 'bg-violet-500/10',
    skills: [
      'Création de chatbots IA',
      'Traitement automatique des messages',
      'Classification de messages',
      'Deep Learning (entraînement)',
      'Génération automatique de réponses',
      'NLP — traitement du langage',
    ],
  },
  {
    icon: GitBranch,
    title: 'Modélisation & Conception',
    color: 'text-amber-400',
    borderColor: 'hover:border-amber-500/30',
    iconBg: 'bg-amber-500/10',
    skills: [
      'UML (cas d\'utilisation, classes…)',
      'Architecture logicielle',
      'Analyse des besoins',
      'Conception orientée objet',
      'Systèmes évolutifs',
      'Documentation technique',
    ],
  },
  {
    icon: Network,
    title: 'Réseaux & Sécurité',
    color: 'text-emerald-400',
    borderColor: 'hover:border-emerald-500/30',
    iconBg: 'bg-emerald-500/10',
    skills: [
      'Architecture réseau (campus, entreprise)',
      'Configuration IP / ports / accès',
      'Maintenance informatique',
      'CCTV & vidéosurveillance',
      'Configuration DVR/NVR (Hikvision)',
      'Accès à distance',
    ],
  },
  {
    icon: Database,
    title: 'Bases de Données',
    color: 'text-cyan-400',
    borderColor: 'hover:border-cyan-500/30',
    iconBg: 'bg-cyan-500/10',
    skills: [
      'MySQL',
      'Modélisation relationnelle',
      'Gestion des tables & schémas',
      'Requêtes SQL (CRUD)',
      'Optimisation des performances',
      'Sauvegardes & migrations',
    ],
  },
  {
    icon: BarChart3,
    title: 'Gestion de Projet',
    color: 'text-orange-400',
    borderColor: 'hover:border-orange-500/30',
    iconBg: 'bg-orange-500/10',
    skills: [
      'Planification & organisation',
      'Respect des délais',
      'Travail en équipe',
      'Suivi de l\'avancement',
      'Communication client',
      'Gestion des priorités',
    ],
  },
  {
    icon: Heart,
    title: 'Soft Skills',
    color: 'text-rose-400',
    borderColor: 'hover:border-rose-500/30',
    iconBg: 'bg-rose-500/10',
    skills: [
      'Leadership',
      'Communication',
      'Résolution de problèmes',
      'Créativité & innovation',
      'Adaptabilité',
      'Gestion du temps',
    ],
  },
];

const techStack = [
  { icon: Monitor, label: 'React' },
  { icon: Server, label: 'Node.js' },
  { icon: Cpu, label: 'Python / AI' },
  { icon: Database, label: 'MySQL' },
  { icon: Figma, label: 'Figma' },
  { icon: Shield, label: 'Network' },
  { icon: MessageSquare, label: 'NLP' },
  { icon: Layers, label: 'UML' },
  { icon: Camera, label: 'CCTV' },
];

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 md:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #05050f 0%, #080814 50%, #05050f 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className={`text-center mb-16 animate-reveal ${isVisible ? 'visible' : ''}`}>
          <span className="neon-badge mb-4 inline-flex">COMPÉTENCES</span>
          <h2 className="section-title text-white mb-4">Mon Expertise</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Une expertise multidisciplinaire pour répondre à tous vos besoins digitaux, du design à l'intelligence artificielle.
          </p>
          <div className="section-divider w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            const stagger = `stagger-${Math.min(i + 1, 8)}` as const;
            return (
              <div
                key={cat.title}
                className={`glass-card p-5 ${cat.borderColor} animate-reveal ${stagger} ${isVisible ? 'visible' : ''}`}
              >
                <div className={`w-10 h-10 rounded-xl ${cat.iconBg} flex items-center justify-center mb-4`}>
                  <Icon size={20} className={cat.color} />
                </div>
                <h3 className={`font-heading font-semibold text-sm mb-4 ${cat.color}`}>
                  {cat.title}
                </h3>
                <ul className="space-y-2">
                  {cat.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2 text-slate-400 text-xs">
                      <span className="w-1 h-1 rounded-full bg-slate-500 mt-1.5 shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className={`animate-reveal stagger-4 ${isVisible ? 'visible' : ''}`}>
          <p className="text-center text-xs text-slate-600 uppercase tracking-widest mb-6">Stack Technologique</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 glass rounded-full text-slate-400 hover:text-sky-400 hover:border-sky-500/30 transition-all duration-200 text-sm border border-white/5 cursor-default"
              >
                <Icon size={14} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
