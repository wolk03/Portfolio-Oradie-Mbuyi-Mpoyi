import { useEffect, useState } from 'react';
import { links, profile } from '../data/profile';

function useLocalTime(timeZone: string) {
  const format = () =>
    new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date());
  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 15_000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);

  return time;
}

export default function Footer() {
  const time = useLocalTime('Africa/Lubumbashi');

  return (
    <footer className="page">
      <div className="relative flex flex-col gap-3 py-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <span data-reveal="line" aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.city}, <span className="tabular-nums">{time}</span>
        </p>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>{profile.motto}</span>
          <a href={links.omnicom} target="_blank" rel="noopener noreferrer" className="link">
            OmniCom
          </a>
          <a href="#" className="group inline-flex items-center gap-1 transition-colors hover:text-fg">
            Haut de page
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5">
              ↑
            </span>
          </a>
        </p>
      </div>
    </footer>
  );
}
