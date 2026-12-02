import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';

interface VideoModalProps { isOpen: boolean; videoUrl: string | null; title: string; onClose: () => void; }

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, videoUrl, title, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);
  if (!isOpen || !videoUrl) return null;
  let embedUrl = videoUrl;
  if (videoUrl.includes('youtu.be/')) embedUrl = `https://www.youtube-nocookie.com/embed/${videoUrl.split('youtu.be/')[1]?.split('?')[0]}`;
  else if (videoUrl.includes('youtube.com/watch?v=')) embedUrl = `https://www.youtube-nocookie.com/embed/${videoUrl.split('v=')[1]?.split('&')[0]}`;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050b]/85 p-3 backdrop-blur-sm sm:p-6" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><section role="dialog" aria-modal="true" aria-labelledby="video-dialog-title" className="w-full max-w-4xl overflow-hidden rounded-2xl bg-[#0e1625] shadow-2xl"><header className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-3 sm:px-6"><h2 id="video-dialog-title" className="font-display font-bold text-slate-100">{title} <span className="font-normal text-slate-400">gameplay</span></h2><div className="flex items-center gap-3"><a href={videoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#00D5FF] hover:underline">YouTube <ExternalLink className="h-4 w-4" /></a><button onClick={onClose} aria-label="Close video" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800"><X className="h-5 w-5" /></button></div></header><div className="aspect-video bg-black"><iframe src={embedUrl} title={`${title} gameplay video`} className="h-full w-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div></section></div>;
};
