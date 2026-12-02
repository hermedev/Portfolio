import React from 'react';
import { Code2 } from 'lucide-react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';

const projectExamples: Record<string, string> = {
  Programming: 'C# gameplay systems across Tokyo Ludo, Warvox, and Cheezy Wheelz',
  'Networking & Multiplayer': 'Tokyo Ludo · Photon migration and reconnect flow',
  'Unity Development': 'Tokyo Ludo · UI, turn management, and state transitions',
  Performance: 'Cheezy Wheelz · pooling, Addressables, and dynamic NavMesh',
  'Version Control': 'Git and GitHub'
};

export const SkillsMatrix: React.FC = () => <section id="skills" className="scroll-mt-20 border-b border-slate-800 bg-[#080D18] py-16 sm:py-20">
  <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
    <div className="space-y-3"><div className="flex items-center gap-2 text-sm font-semibold text-[#00D5FF]"><Code2 className="h-4 w-4" />How I work</div><h2 className="text-3xl font-bold tracking-tight text-slate-100">Technical strengths</h2><p className="max-w-md text-base leading-7 text-slate-300">Tools and systems I’ve applied to specific gameplay and mobile work.</p></div>
    <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">{TECHNICAL_SKILLS.map(cat => <article key={cat.category} className="space-y-2 border-t border-slate-700 pt-4"><h3 className="font-semibold text-slate-100">{cat.category}</h3><p className="text-sm leading-6 text-slate-300">{cat.skills.join(' · ')}</p><p className="text-xs leading-5 text-slate-400">{projectExamples[cat.category]}</p></article>)}</div>
  </div>
</section>;
