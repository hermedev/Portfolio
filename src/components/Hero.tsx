import React from 'react';
import { ArrowDown, ArrowUpRight, FileText, Github, Mail, MapPin } from 'lucide-react';
import { MIDHUN_INFO } from '../data/portfolioData';
import { LinkedInIcon } from './icons/LinkedInIcon';

interface HeroProps {
  onOpenContact: () => void;
  resumeUrl: string;
  onViewGames?: () => void;
  onNavigateToSection?: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, resumeUrl, onViewGames }) => (
  <section id="about" className="relative overflow-hidden border-b border-slate-800 bg-[#080D18] py-16 sm:py-24 lg:py-28">
    <div className="absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#00D5FF]/10 blur-3xl opacity-70" />
    <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.35fr_.65fr] lg:gap-16">
      <div className="order-2 space-y-7 lg:order-1">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#00D5FF]">
          <span className="h-2 w-2 rounded-full bg-[#00D5FF]" /> Unity Game Developer <span className="text-slate-500">/</span> C#
        </div>
        <div className="space-y-4">
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-100 sm:text-5xl lg:text-6xl">I build gameplay systems for Unity games.</h1>
          <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">I’m Midhun Babu, a Unity developer working across multiplayer features, mobile gameplay, and 2D/3D systems. My recent studio work includes Tokyo Ludo, Warvox, and Cheezy Wheelz.</p>
        </div>
        <div className="flex flex-wrap gap-3 pt-1">
          {onViewGames ? <button onClick={onViewGames} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#00D5FF] px-5 text-sm font-semibold text-[#06111a] transition-colors hover:bg-[#00a8cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D5FF]">Explore my work <ArrowDown className="h-4 w-4" /></button> : null}
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 bg-[#0e1625] px-5 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D5FF]"><FileText className="h-4 w-4" /> Resume</a>
          <button onClick={onOpenContact} className="inline-flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-[#00D5FF] hover:text-[#00a8cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D5FF]">Get in touch <ArrowUpRight className="h-4 w-4" /></button>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-800 pt-5 text-sm text-slate-300">
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-[#00D5FF]" />{MIDHUN_INFO.location}</span>
          <a href={MIDHUN_INFO.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[#00D5FF]"><Github className="h-4 w-4" />GitHub</a>
          <a href={MIDHUN_INFO.linkedIn} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[#00D5FF]"><LinkedInIcon className="h-4 w-4" />LinkedIn</a>
          <a href={`mailto:${MIDHUN_INFO.email}`} className="inline-flex items-center gap-2 hover:text-[#00D5FF]"><Mail className="h-4 w-4" />Email</a>
        </div>
      </div>
      <div className="order-1 mx-auto w-full max-w-sm lg:order-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#111c2e] shadow-xl shadow-black/30">
          <img src={MIDHUN_INFO.photo} alt={MIDHUN_INFO.name} className="h-full w-full object-cover object-top" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111a15]/80 to-transparent p-5 pt-16 text-sm font-medium text-white">Gameplay · Multiplayer · Mobile</div>
        </div>
      </div>
    </div>
  </section>
);
