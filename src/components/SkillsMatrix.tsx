import React from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';

const examples = [
  'Photon PUN / Fusion — Tokyo Ludo',
  'Mirror — Warvox',
  'Addressables, pooling, NavMesh — Cheezy Wheelz',
  'C#, Unity, 2D/3D gameplay — studio and personal projects'
];

export const SkillsMatrix: React.FC = () => <section id="skills" className="scroll-mt-20 border-b border-slate-800 bg-[#080D18] py-16 sm:py-20">
  <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
    <div className="space-y-3"><div className="flex items-center gap-2 text-sm font-semibold text-[#00D5FF]"><Code2 className="h-4 w-4" />How I work</div><h2 className="text-3xl font-bold tracking-tight text-slate-100">Technical strengths</h2><p className="max-w-md text-base leading-7 text-slate-300">The tools and systems I’ve used across studio projects and prototypes.</p></div>
    <div className="grid gap-8 sm:grid-cols-2">{TECHNICAL_SKILLS.slice(0, 4).map(cat => <div key={cat.category} className="space-y-2 border-t border-slate-700 pt-4"><h3 className="font-semibold text-slate-100">{cat.category}</h3><p className="text-sm leading-6 text-slate-300">{cat.skills.join(' · ')}</p></div>)}<div className="space-y-3 border-t border-slate-700 pt-4 sm:col-span-2"><h3 className="font-semibold text-slate-100">Applied in projects</h3><ul className="grid gap-2 sm:grid-cols-2">{examples.map(item => <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-300"><ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#00D5FF]" />{item}</li>)}</ul></div></div>
  </div>
</section>;
