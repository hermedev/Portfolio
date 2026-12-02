import React from 'react';
import { ArrowUpRight, Github, Mail } from 'lucide-react';
import { MIDHUN_INFO } from '../data/portfolioData';
import { LinkedInIcon } from './icons/LinkedInIcon';

export const ContactSection: React.FC = () => <section id="contact" className="scroll-mt-20 bg-[#080D18] py-16 sm:py-20">
  <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl space-y-4"><div className="flex items-center gap-2 text-sm font-semibold text-[#00D5FF]"><Mail className="h-4 w-4" />Contact</div><h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">Have a game that needs building?</h2><p className="text-base leading-7 text-slate-300">I’m open to Unity gameplay and game development opportunities. Reach out by email or find me on GitHub and LinkedIn.</p><a href={`mailto:${MIDHUN_INFO.email}?subject=${encodeURIComponent('Unity development opportunity')}`} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#00D5FF] px-5 text-sm font-semibold text-[#06111a] hover:bg-[#00a8cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D5FF]">Email Midhun <ArrowUpRight className="h-4 w-4" /></a><p className="text-sm text-slate-400">{MIDHUN_INFO.location} · {MIDHUN_INFO.email}</p></div>
    <div className="flex gap-3"><a href={MIDHUN_INFO.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-700 bg-[#0e1625] text-slate-200 hover:border-[#00D5FF] hover:text-[#00D5FF]"><Github className="h-5 w-5" /></a><a href={MIDHUN_INFO.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-700 bg-[#0e1625] text-slate-200 hover:border-[#00D5FF] hover:text-[#00D5FF]"><LinkedInIcon className="h-5 w-5" /></a></div>
  </div>
</section>;
