import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { MapPin, Download, Award, Users, Code, Lightbulb, Brain } from 'lucide-react';

const highlights = [
  { icon: Code, label: 'Full-Stack Dev', color: 'text-sky-400' },
  { icon: Brain, label: 'AI Specialist', color: 'text-violet-400' },
  { icon: Award, label: 'UI/UX Designer', color: 'text-cyan-400' },
  { icon: Users, label: 'Team Leader', color: 'text-emerald-400' },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className={`animate-reveal ${isVisible ? 'visible' : ''}`}>
          <span className="neon-badge mb-4 inline-flex">À PROPOS</span>
          <h2 className="section-title text-white mb-2">Qui suis-je ?</h2>
          <div className="section-divider w-24 mb-16" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT: Photo principale (casual/debout) */}
          <div className={`relative animate-reveal stagger-2 ${isVisible ? 'visible' : ''}`}>
            <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-2xl"
              style={{ border: '1px solid rgba(56,189,248,0.15)' }}>
              <img
                src="/images/oradie-casual.jpg"
                alt="Oradie Mbuyi"
                className="w-full h-full object-cover object-top opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Name badge at bottom */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass rounded-xl px-4 py-3 border border-sky-500/20">
                  <p className="text-white font-heading font-bold text-lg">Oradie Mbuyi</p>
                  <p className="text-sky-400 font-mono text-xs mt-0.5">Developer · AI · Designer</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 glass rounded-2xl p-4 shadow-xl border border-sky-500/20 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-violet-600 flex items-center justify-center shrink-0">
                  <Lightbulb size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-sm font-heading font-semibold text-white">Innovation First</div>
                  <div className="text-xs text-slate-500">Solutions créatives</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Texte + photo lecture côte à côte */}
          <div className={`animate-reveal stagger-3 ${isVisible ? 'visible' : ''}`}>
            <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
              <MapPin size={14} className="text-sky-400" />
              République Démocratique du Congo
            </div>

            <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2 leading-tight">
              Oradie <span className="gradient-text">Mbuyi</span>
            </h3>
            <p className="text-sky-400 font-mono text-sm mb-6">
              Developer · AI Specialist · Creative Designer
            </p>

            {/* Description + photo lecture côte à côte */}
            <div className="flex flex-col md:flex-row gap-5 mb-6 items-start">
              <div className="flex-1">
                <p className="text-slate-400 leading-relaxed mb-4">
                  Je suis un professionnel polyvalent passionné par la technologie et l'innovation.
                  Avec une expertise couvrant le développement logiciel, l'intelligence artificielle,
                  le design graphique et les infrastructures réseau, je suis capable de concevoir et
                  déployer des solutions digitales complètes — de A à Z.
                </p>

                <p className="text-slate-400 leading-relaxed">
                  Ma force réside dans ma capacité à comprendre les besoins complexes des clients et
                  à les transformer en solutions concrètes, performantes et esthétiques. Je combine
                  rigueur technique et vision créative pour livrer des projets qui font la différence.
                </p>
              </div>

              {/* Photo lecture - à droite du texte */}
              <div className="relative shrink-0 w-36 h-44 rounded-xl overflow-hidden shadow-lg"
                style={{ border: '1px solid rgba(167,139,250,0.25)' }}>
                <img
                  src="/images/oradie-reading.jpg"
                  alt="Oradie en lecture"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-900/40 to-transparent" />
                <div className="absolute bottom-2 left-0 right-0 text-center">
                  <span className="text-xs text-violet-300 font-mono bg-black/40 px-2 py-0.5 rounded-full">
                    En apprentissage
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map(({ icon: Icon, label, color }) => (
                <div key={label} className="glass-card p-3 flex items-center gap-3">
                  <Icon size={18} className={color} />
                  <span className="text-sm font-medium text-slate-300">{label}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary inline-flex">
              <Download size={18} />
              <span>Travailler avec moi</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
