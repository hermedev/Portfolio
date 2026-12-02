import React from 'react';
import { ArrowUp } from 'lucide-react';
import { MIDHUN_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => <footer className="border-t border-slate-800 bg-[#080D18] text-sm text-slate-400"><div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>© {new Date().getFullYear()} {MIDHUN_INFO.name} · Unity Game Developer</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex min-h-10 items-center gap-2 self-start font-medium text-[#00D5FF] hover:text-[#00a8cc] sm:self-auto">Back to top <ArrowUp className="h-4 w-4" /></button></div></footer>;
