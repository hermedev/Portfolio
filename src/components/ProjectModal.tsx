import React, { useEffect, useRef, useState } from 'react';
import { X, ExternalLink, Youtube, Globe, ArrowUpRight } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps { project: Project | null; onClose: () => void; }

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'contributions'>('overview');
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!project) return;
    setActiveTab('overview');
    const previous = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => { document.removeEventListener('keydown', handleKey); previous?.focus(); };
  }, [project, onClose]);
  if (!project) return null;
  const isStudioProject = project.category === 'Studio Project';
  return <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#02050b]/85 p-3 backdrop-blur-sm sm:p-6" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="my-6 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#0e1625] shadow-2xl">
      <header className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-7"><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wide text-[#00D5FF]">{project.company || project.category}</p><h2 id="project-dialog-title" className="truncate text-xl font-bold text-slate-100">{project.title}</h2></div><button ref={closeButton} onClick={onClose} aria-label="Close project details" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-100"><X className="h-5 w-5" /></button></header>
      <div className="space-y-6 overflow-y-auto p-5 sm:p-7">
        {project.image && <div className="overflow-hidden rounded-xl bg-[#111c2e]"><img src={project.image} alt={`${project.title} logo`} className={`max-h-[22rem] w-full ${project.id === 'tokyo-ludo' ? 'object-contain' : 'object-cover'}`} /></div>}
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-400"><span>{project.genre}</span>{project.platforms.map(p => <span key={p}>{p}</span>)}</div>
        <div className="flex gap-5 border-b border-slate-800"><button onClick={() => setActiveTab('overview')} aria-pressed={activeTab === 'overview'} className={`min-h-11 border-b-2 px-1 text-sm font-semibold ${activeTab === 'overview' ? 'border-[#00D5FF] text-[#00D5FF]' : 'border-transparent text-slate-400 hover:text-slate-100'}`}>Project overview</button>{isStudioProject && <button onClick={() => setActiveTab('contributions')} aria-pressed={activeTab === 'contributions'} className={`min-h-11 border-b-2 px-1 text-sm font-semibold ${activeTab === 'contributions' ? 'border-[#00D5FF] text-[#00D5FF]' : 'border-transparent text-slate-400 hover:text-slate-100'}`}>My contributions</button>}</div>
        {activeTab === 'contributions' && isStudioProject ? <div className="space-y-3"><h3 className="font-bold text-slate-100">Work I contributed</h3><ul className="space-y-3">{project.keyContributions.map((item, i) => <li key={i} className="flex gap-3 text-sm leading-6 text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D5FF]" />{item}</li>)}</ul><p className="text-xs leading-5 text-slate-400">Descriptions reflect my contributions; the studio team built the projects collaboratively.</p></div> : <div className="space-y-6"><div className="space-y-2"><h3 className="font-bold text-slate-100">The project</h3><p className="text-sm leading-7 text-slate-300">{project.overview}</p></div><div className="space-y-3"><h3 className="font-bold text-slate-100">Technical notes</h3><div className="grid gap-4 sm:grid-cols-2">{project.architectureHighlights.map((item, i) => <div key={i} className="border-t border-slate-800 pt-3"><h4 className="font-semibold text-[#00D5FF]">{item.title}</h4><p className="mt-1 text-sm leading-6 text-slate-300">{item.description}</p></div>)}</div></div><div className="space-y-2"><h3 className="font-bold text-slate-100">Tools &amp; technologies</h3><p className="text-sm leading-6 text-slate-300">{project.techStack.join(' · ')}</p></div></div>}
        <div className="flex flex-wrap gap-2 border-t border-slate-800 pt-5">{project.links.map((link, i) => { const video = link.type === 'youtube'; const playable = link.type === 'webgl' || link.type === 'unityplay'; return <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#0e1625] px-4 text-sm font-medium text-slate-200 hover:border-[#00D5FF] hover:text-[#00D5FF]">{video ? <Youtube className="h-4 w-4" /> : playable ? <Globe className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}{link.label}<ArrowUpRight className="h-3.5 w-3.5" /></a>; })}</div>
      </div>
    </section>
  </div>;
};
