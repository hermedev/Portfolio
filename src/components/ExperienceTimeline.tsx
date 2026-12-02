import React from 'react';
import { Briefcase, CalendarDays } from 'lucide-react';
import { WORK_HISTORY } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => <section id="experience" className="scroll-mt-20 border-b border-slate-800 bg-[#0e1625] py-16 sm:py-20">
  <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
    <div className="space-y-3"><div className="flex items-center gap-2 text-sm font-semibold text-[#00D5FF]"><Briefcase className="h-4 w-4" />Experience</div><h2 className="text-3xl font-bold tracking-tight text-slate-100">Where I’ve worked</h2><p className="max-w-md text-base leading-7 text-slate-300">Studio work, focused training, and education.</p></div>
    <div className="space-y-10">{WORK_HISTORY.map(item => <article key={`${item.role}-${item.company}`} className="border-t border-slate-800 pt-5"><div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"><div><h3 className="text-lg font-bold text-slate-100">{item.role}</h3><p className="mt-1 text-sm font-medium text-[#00D5FF]">{item.company}</p></div><div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-400"><span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{item.period}</span><span>{item.location}</span></div></div>{item.type !== 'Education' && <><p className="mt-4 text-sm leading-6 text-slate-300">{item.summary}</p><ul className="mt-3 space-y-2">{item.achievements.map(achievement => <li key={achievement} className="flex gap-3 text-sm leading-6 text-slate-300"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D5FF]" />{achievement}</li>)}</ul></>}</article>)}</div>
  </div>
</section>;
