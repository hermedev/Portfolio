import React, { useState } from 'react';
import { ArrowUpRight, Download, Gamepad2, Play } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (projectId: string) => void;
  onOpenVideo: (videoUrl: string, title: string) => void;
  onViewAllGames?: () => void;
  isTeaser?: boolean;
}

type Filter = 'All' | 'Studio Games' | 'Multiplayer' | 'WebGL / Playable' | 'In development' | '3D Games' | '2D Games';

const FILTERS: Filter[] = ['All', 'Studio Games', 'Multiplayer', 'WebGL / Playable', 'In development', '3D Games', '2D Games'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject, onOpenVideo, onViewAllGames, isTeaser = false }) => {
  const [selectedFilter, setSelectedFilter] = useState<Filter>('All');
  const projects = isTeaser ? PROJECTS.filter(p => p.category === 'Studio Project') : PROJECTS.filter(p => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Studio Games') return p.category === 'Studio Project';
    if (selectedFilter === 'Multiplayer') return p.platforms.includes('Multiplayer') || p.techStack.some(t => /fusion|pun|mirror/i.test(t));
    if (selectedFilter === 'WebGL / Playable') return p.platforms.some(plat => /webgl/i.test(plat)) || p.links.some(l => l.type === 'webgl' || l.type === 'unityplay');
    if (selectedFilter === 'In development') return p.status === 'In Development';
    if (selectedFilter === '3D Games') return p.genre.includes('3D') || p.platforms.includes('3D Physics');
    if (selectedFilter === '2D Games') return p.genre.includes('2D') || p.platforms.includes('2D Platformer');
    return true;
  });
  const studioWork = projects.filter(p => p.category === 'Studio Project');
  const personalWork = projects.filter(p => p.category !== 'Studio Project');
  const renderCard = (project: typeof PROJECTS[number]) => {
    const playable = project.links.find(l => l.type === 'webgl' || l.type === 'unityplay');
    const video = project.links.find(l => l.type === 'youtube');
    const download = project.links.find(l => l.type === 'download');
    const inDevelopment = project.status === 'In Development';
    return <article key={project.id} className="group overflow-hidden rounded-xl border border-slate-800 bg-[#0e1625] transition-shadow hover:shadow-lg hover:shadow-black/30">
      <button onClick={() => onSelectProject(project.id)} aria-label={`Read ${project.title} project details`} className="block w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#00D5FF]">
        <div className={`relative aspect-[16/9] overflow-hidden ${project.image ? 'bg-[#111c2e]' : 'bg-[#111827]'}`}>
          {project.image && <img src={project.image} alt={`${project.title} logo`} loading="lazy" className={`h-full w-full ${project.id === 'tokyo-ludo' ? 'object-contain' : 'object-cover transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100'}`} />}
          {inDevelopment
            ? <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#0e1625]/95 px-3 py-1 text-xs font-semibold text-amber-300"><span className="h-1.5 w-1.5 rounded-full bg-amber-400" />In development</span>
            : <span className="absolute left-4 top-4 rounded-full bg-[#0e1625]/95 px-3 py-1 text-xs font-semibold text-slate-100">{project.category === 'Studio Project' ? 'Studio work' : project.category === 'Prototype' ? 'Prototype' : 'Personal project'}</span>}
        </div>
        <div className="space-y-3 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-xl font-bold tracking-tight text-slate-100">{project.title}</h3><span className="text-sm text-slate-400">{project.genre}</span></div>
          {project.company && <p className="text-sm font-medium text-[#00D5FF]">{project.company}</p>}
          <p className="text-sm leading-6 text-slate-300">{project.tagline}</p>
          <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs font-medium text-slate-400">{project.techStack.slice(0, 4).map(t => <span key={t}>{t}</span>)}</div>
          {project.progress && <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs font-medium"><span className="text-amber-300">Work in progress</span><span className="text-slate-400">{project.progress.percent}% complete</span></div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-700/70"><div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-[#00D5FF]" style={{ width: `${project.progress.percent}%` }} /></div>
          </div>}
        </div>
      </button>
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-800 px-5 py-4 sm:px-6">
        {playable && <a href={playable.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#00D5FF] px-4 text-sm font-semibold text-[#06111a] hover:bg-[#00a8cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D5FF]"><Play className="h-4 w-4" />Play project</a>}
        {download && <a href={download.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#00D5FF] px-4 text-sm font-semibold text-[#06111a] hover:bg-[#00a8cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D5FF]"><Download className="h-4 w-4" />Try the build</a>}
        {video && <button onClick={() => onOpenVideo(video.url, project.title)} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#00D5FF] px-4 text-sm font-semibold text-[#06111a] hover:bg-[#00a8cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D5FF]"><Play className="h-4 w-4" />Watch gameplay</button>}
        <button onClick={() => onSelectProject(project.id)} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-200 hover:bg-slate-800">Project details <ArrowUpRight className="h-4 w-4" /></button>
        {project.category === 'Studio Project' && <span className="ml-auto text-xs text-slate-400">Studio project · limited public material</span>}
      </div>
    </article>;
  };
  return <section id="games" className="scroll-mt-20 border-b border-slate-800 bg-[#0e1625] py-16 sm:py-24">
    <div className="mx-auto max-w-6xl space-y-10 px-5 sm:px-8">
      <div className="flex flex-col gap-5 border-b border-slate-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3"><div className="flex items-center gap-2 text-sm font-semibold text-[#00D5FF]"><Gamepad2 className="h-4 w-4" />Selected work</div><h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">{isTeaser ? 'Games I’ve worked on' : 'Projects & prototypes'}</h2><p className="max-w-2xl text-base leading-7 text-slate-300">Studio gameplay work and personal Unity projects. Open a project for the technical breakdown.</p></div>
        {!isTeaser && <div className="flex flex-wrap gap-2" aria-label="Filter projects">{(FILTERS).map(tab => <button key={tab} aria-pressed={selectedFilter === tab} onClick={() => setSelectedFilter(tab)} className={`min-h-10 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D5FF] ${selectedFilter === tab ? 'bg-[#00D5FF] text-[#06111a]' : 'border border-slate-700 bg-[#0e1625] text-slate-300 hover:bg-slate-800'}`}>{tab}</button>)}</div>}
      </div>
      {isTeaser ? <><div className="grid grid-cols-1 gap-6 md:grid-cols-2">{studioWork.map(renderCard)}</div><div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#111c2e] p-5 sm:p-6"><p className="text-sm leading-6 text-slate-300">Studio projects have limited public code and gameplay links. Open a case study to see my role and the systems I worked on.</p>{onViewAllGames && <button onClick={onViewAllGames} className="min-h-11 shrink-0 rounded-lg border border-slate-700 bg-[#0e1625] px-4 text-sm font-semibold text-slate-200 hover:bg-slate-800">See personal projects <ArrowUpRight className="ml-1 inline h-4 w-4" /></button>}</div></> : selectedFilter === 'All' ? <div className="space-y-12"><div className="space-y-5"><h3 className="text-xl font-bold text-slate-100">Studio work</h3><div className="grid grid-cols-1 gap-6 md:grid-cols-2">{studioWork.map(renderCard)}</div></div><div className="space-y-5"><h3 className="text-xl font-bold text-slate-100">Personal projects &amp; prototypes</h3><div className="grid grid-cols-1 gap-6 md:grid-cols-2">{personalWork.map(renderCard)}</div></div></div> : <div className="grid grid-cols-1 gap-6 md:grid-cols-2">{projects.map(renderCard)}</div>}
    </div>
  </section>;
};
