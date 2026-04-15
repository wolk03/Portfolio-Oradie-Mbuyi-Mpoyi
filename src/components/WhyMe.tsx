import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Layers, Target, Lightbulb, Shield, Clock, TrendingUp } from 'lucide-react';

const reasons = [
  {
    icon: Layers,
    title: 'Expertise Multidisciplinaire',
    description: 'Dev, Design, IA, Réseaux — tout sous un même toit. Un seul interlocuteur pour l\'ensemble de votre projet digital.',
    color: 'text-sky-400',
    iconBg: 'bg-sky-500/10 border-sky-500/20',
    number: '01',
  },
  {
    icon: Target,
    title: 'Solutions Complètes',
    description: 'De l\'analyse des besoins au déploiement final, je vous accompagne à chaque étape avec une vision globale de votre projet.',
    color: 'text-violet-400',
    iconBg: 'bg-violet-500/10 border-violet-500/20',
    number: '02',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Constante',
    description: 'Toujours à la pointe des dernières technologies — IA générative, frameworks modernes, solutions cloud natives.',
    color: 'text-amber-400',
    iconBg: 'bg-amber-500/10 border-amber-500/20',
    number: '03',
  },
  {
    icon: Shield,
    title: 'Fiabilité & Qualité',
    description: 'Code propre, architectures robustes et livrables testés. Chaque projet est traité avec la rigueur d\'un professionnel.',
    color: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/20',
    number: '04',
  },
  {
    icon: Clock,
    title: 'Respect des Délais',
    description: 'Organisation rigoureuse et communication transparente. Vos projets sont livrés à temps, sans compromis sur la qualité.',
    color: 'text-cyan-400',
    iconBg: 'bg-cyan-500/10 border-cyan-500/20',
    number: '05',
  },
  {
    icon: TrendingUp,
    title: 'Performance & Croissance',
    description: 'Des solutions optimisées pour performer et évoluer avec votre activité. Investissez dans le long terme.',
    color: 'text-pink-400',
    iconBg: 'bg-pink-500/10 border-pink-500/20',
    number: '06',
  },
];

export default function WhyMe() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="why" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-violet-600/6 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-sky-500/6 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className={`text-center mb-16 animate-reveal ${isVisible ? 'visible' : ''}`}>
          <span className="neon-badge mb-4 inline-flex">POURQUOI MOI ?</span>
          <h2 className="section-title text-white mb-4">
            Ce qui me <span className="gradient-text">distingue</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Six raisons solides de me confier vos projets les plus ambitieux.
          </p>
          <div className="section-divider w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            const stagger = `stagger-${Math.min(i + 1, 6)}` as const;
            return (
              <div
                key={reason.title}
                className={`glass-card p-6 group animate-reveal ${stagger} ${isVisible ? 'visible' : ''}`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-12 h-12 rounded-2xl border ${reason.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={22} className={reason.color} />
                  </div>
                  <span className="font-mono text-3xl font-bold text-white/5 group-hover:text-white/8 transition-colors">
                    {reason.number}
                  </span>
                </div>

                <h3 className={`font-heading font-semibold text-white text-base mb-3 group-hover:${reason.color} transition-colors`}>
                  {reason.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {reason.description}
                </p>

                <div className={`mt-5 h-px w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r from-transparent via-current to-transparent ${reason.color} opacity-30`} />
              </div>
            );
          })}
        </div>

        <div className={`mt-16 text-center animate-reveal stagger-4 ${isVisible ? 'visible' : ''}`}>
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto border border-sky-500/10">
            <p className="text-2xl font-heading font-semibold text-white mb-3">
              Prêt à démarrer votre projet ?
            </p>
            <p className="text-slate-400 mb-6">
              Contactez-moi dès aujourd'hui pour une consultation gratuite et découvrons ensemble comment transformer vos idées en réalité.
            </p>
            <a href="#contact" className="btn-primary inline-flex">
              <span>Démarrer maintenant</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
