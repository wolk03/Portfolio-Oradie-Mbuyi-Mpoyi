import { ExternalLink } from 'lucide-react';

export default function MadeInOmniCom() {
  return (
    <div className="fixed bottom-6 right-6 z-[100] group">
      <a
        href="https://omnicom-plateforme.onrender.com"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-[#05050f]/80 backdrop-blur-xl border border-white/10 px-4 py-2.5 rounded-full shadow-2xl hover:border-sky-500/50 hover:bg-sky-500/5 transition-all duration-300 group-hover:scale-105"
      >
        <div className="w-7 h-7 rounded-full bg-black border border-white/20 flex items-center justify-center overflow-hidden shrink-0">
          <img src="/images/omnicom-logo.jpg" alt="OmniCom Logo" className="w-full h-full object-contain" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-500 font-mono leading-none uppercase tracking-tighter">Made with precision in</span>
          <span className="text-xs font-bold text-white leading-tight flex items-center gap-1">
            OmniCom <ExternalLink size={10} className="text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </span>
        </div>
      </a>
    </div>
  );
}
