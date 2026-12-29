import { useEffect } from 'react';
import { useHash } from './hooks';
import { Home } from './views/Home';
import { LessonView } from './views/LessonView';
import { SimView } from './views/SimView';
import { LabView, ChallengeView } from './views/LabView';
import { useStore } from './store/createStore';
import { progress } from './store/progress';
import { LESSONS } from './lessons';

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
      <rect width="32" height="32" rx="8" fill="#141820" stroke="rgba(255,255,255,0.1)" />
      <path d="M4 16h24M20 4v24" stroke="rgba(255,255,255,0.22)" />
      <circle cx="20" cy="16" r="8.5" fill="none" stroke="rgba(255,255,255,0.18)" strokeDasharray="2 2" />
      <path d="M11 8.5l4 4M15 8.5l-4 4M11 19.5l4 4M15 19.5l-4 4" stroke="#FC6255" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Header({ route }: { route: string }) {
  const lessonsDone = useStore(progress, (p) => Object.values(p.lessons).filter(Boolean).length);
  const nav = [
    { href: '#home', label: 'Lessons', on: route === 'home' || route.startsWith('l-') },
    { href: '#sim', label: 'Simulator', on: route === 'sim' },
    { href: '#lab', label: 'Mastery Lab', on: route.startsWith('lab') || route === 'challenges' || route.startsWith('ch-') },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1500px] items-center gap-4 px-4 lg:px-6">
        <a href="#home" className="flex items-center gap-2.5">
          <Logo />
          <span className="hidden font-serif text-[1.35rem] leading-none text-ink min-[420px]:inline">Locus</span>
          <span className="hidden text-[12px] text-ink-mute sm:inline">Classical Control Systems</span>
        </a>
        <nav className="ml-auto flex items-center gap-1">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors sm:px-3 sm:text-[13.5px] ${n.on ? 'bg-white/[0.08] text-ink' : 'text-ink-dim hover:text-ink'}`}>{n.label}</a>
          ))}
        </nav>
        <span className="hidden font-mono text-[11.5px] text-ink-mute md:inline">{lessonsDone}/{LESSONS.length}</span>
      </div>
    </header>
  );
}

export function App() {
  const raw = useHash();
  const route = raw || 'home';
  useEffect(() => { window.scrollTo({ top: 0 }); }, [route]);
  let page;
  if (route.startsWith('l-')) page = <LessonView id={route.slice(2)} />;
  else if (route === 'sim') page = <SimView />;
  else if (route === 'lab') page = <LabView tab="practice" />;
  else if (route.startsWith('lab-')) page = <LabView tab="practice" topic={route.slice(4)} />;
  else if (route === 'challenges') page = <LabView tab="challenges" />;
  else if (route.startsWith('ch-')) page = <ChallengeView id={route.slice(3)} />;
  else page = <Home />;
  return (
    <div className="min-h-screen">
      <Header route={route} />
      <main key={route.startsWith('l-') || route.startsWith('ch-') ? route : route.split('-')[0]}>{page}</main>
      <footer className="border-t border-white/[0.06] py-8 text-center text-[12px] text-ink-mute">
        Locus — an interactive companion to the Classical Control Systems lecture notes. All plots are computed in your browser; progress is saved on this device only.
      </footer>
    </div>
  );
}
