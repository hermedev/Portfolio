import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';

interface NavbarProps {
  activeView: 'about' | 'games';
  onSelectView: (view: 'about' | 'games', scrollToId?: string) => void;
  resumeUrl: string;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeView, onSelectView, resumeUrl, onOpenContact }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = (view: 'about' | 'games', id?: string) => { onSelectView(view, id); setMenuOpen(false); };
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#080D18]/95 backdrop-blur">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        <button onClick={() => navigate('about')} className="text-left text-base font-bold tracking-tight text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D5FF]">
          Midhun Babu <span className="font-normal text-slate-400">/ Unity Developer</span>
        </button>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          <button onClick={() => navigate('about')} className={`text-sm ${activeView === 'about' ? 'font-semibold text-[#00D5FF]' : 'text-slate-300 hover:text-slate-100'}`}>About</button>
          <button onClick={() => navigate('games')} className={`text-sm ${activeView === 'games' ? 'font-semibold text-[#00D5FF]' : 'text-slate-300 hover:text-slate-100'}`}>Projects</button>
          <button onClick={() => navigate('about', 'experience')} className="text-sm text-slate-300 hover:text-slate-100">Experience</button>
          <button onClick={() => navigate('about', 'contact')} className="text-sm text-slate-300 hover:text-slate-100">Contact</button>
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 px-3.5 text-sm font-medium text-slate-200 hover:bg-[#0e1625]"><FileText className="h-4 w-4" />Resume</a>
          <button onClick={onOpenContact} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#00D5FF] px-4 text-sm font-semibold text-[#06111a] hover:bg-[#00a8cc]">Let’s talk <ArrowUpRight className="h-4 w-4" /></button>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 hover:bg-[#0e1625] md:hidden">{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
      </div>
      {menuOpen && <nav aria-label="Mobile navigation" className="space-y-1 border-t border-slate-800 bg-[#080D18] px-5 py-4 md:hidden">
        <button onClick={() => navigate('about')} className="block min-h-11 w-full rounded-lg px-3 text-left text-sm font-medium text-slate-200 hover:bg-[#0e1625]">About</button>
        <button onClick={() => navigate('games')} className="block min-h-11 w-full rounded-lg px-3 text-left text-sm font-medium text-slate-200 hover:bg-[#0e1625]">Projects</button>
        <button onClick={() => navigate('about', 'experience')} className="block min-h-11 w-full rounded-lg px-3 text-left text-sm font-medium text-slate-200 hover:bg-[#0e1625]">Experience</button>
        <button onClick={() => navigate('about', 'contact')} className="block min-h-11 w-full rounded-lg px-3 text-left text-sm font-medium text-slate-200 hover:bg-[#0e1625]">Contact</button>
        <div className="flex gap-2 pt-2"><a href={resumeUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-slate-700 text-sm font-medium text-slate-200">Resume</a><button onClick={() => { setMenuOpen(false); onOpenContact(); }} className="min-h-11 flex-1 rounded-lg bg-[#00D5FF] text-sm font-semibold text-[#06111a]">Let’s talk</button></div>
      </nav>}
    </header>
  );
};
