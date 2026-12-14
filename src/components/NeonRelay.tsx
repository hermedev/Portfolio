import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Gamepad2, RotateCcw, Sparkles } from 'lucide-react';

const START = { x: 9, y: 76 };
const ORBS = [{ x: 27, y: 28 }, { x: 49, y: 72 }, { x: 70, y: 34 }, { x: 88, y: 68 }];
type Point = { x: number; y: number };

export const NeonRelay: React.FC = () => {
  const [player, setPlayer] = useState<Point>(START);
  const [collected, setCollected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const boardRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Point>(START);
  const won = collected.length === ORBS.length;

  const move = useCallback((direction: string) => {
    const current = playerRef.current;
    const next = {
      x: Math.max(5, Math.min(95, current.x + (direction === 'left' ? -5 : direction === 'right' ? 5 : 0))),
      y: Math.max(12, Math.min(88, current.y + (direction === 'up' ? -8 : direction === 'down' ? 8 : 0))),
    };
    playerRef.current = next;
    setPlayer(next);
    setMoves(count => count + 1);
    ORBS.forEach((orb, index) => {
      if (Math.hypot(next.x - orb.x, next.y - orb.y) < 7) {
        setCollected(items => items.includes(index) ? items : [...items, index]);
      }
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const directions: Record<string, string> = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right' };
      if (directions[key] && boardRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        move(directions[key]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [move]);

  const reset = () => { playerRef.current = START; setPlayer(START); setCollected([]); setMoves(0); boardRef.current?.focus(); };
  const directions = [
    { name: 'up', Icon: ArrowUp, className: 'col-start-2 row-start-1' },
    { name: 'left', Icon: ArrowLeft, className: 'col-start-1 row-start-2' },
    { name: 'down', Icon: ArrowDown, className: 'col-start-2 row-start-2' },
    { name: 'right', Icon: ArrowRight, className: 'col-start-3 row-start-2' },
  ];

  return (
    <section aria-labelledby="neon-relay-title" className="border-b border-slate-800 bg-[#080D18] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#00D5FF]"><Gamepad2 className="h-4 w-4" />A tiny playable experiment</div>
            <h2 id="neon-relay-title" className="text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">Neon Relay <span className="text-slate-500">/ collect the signals</span></h2>
            <p className="mt-2 text-sm text-slate-400">Move through the field and gather all four data orbs.</p>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400" aria-live="polite">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#0e1625] px-3 py-2"><Sparkles className="h-4 w-4 text-cyan-300" />{collected.length}/{ORBS.length} signals</span>
            <button onClick={reset} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 px-3 hover:border-cyan-400 hover:text-white" aria-label="Reset Neon Relay"><RotateCcw className="h-4 w-4" />Reset</button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#060b14] shadow-[0_20px_80px_-35px_rgba(0,213,255,.35)]">
          <div ref={boardRef} tabIndex={0} role="application" aria-label="Neon Relay game field. Focus here, then use the arrow keys or W A S D to move." className="neon-relay-board relative aspect-[16/8] min-h-[240px] overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400">
            <div className="relay-sun" />
            <div className="relay-horizon" />
            <div className="relay-grid" />
            <div className="relay-scanline" aria-hidden="true" />
            <div className="absolute left-5 top-4 z-10 font-mono text-[10px] uppercase tracking-[.22em] text-cyan-100/60">Sector 04 <span className="mx-2 text-cyan-300/30">/</span> Data recovery</div>
            {ORBS.map((orb, index) => !collected.includes(index) && (
              <div key={index} className="relay-orb absolute z-10" style={{ left: `${orb.x}%`, top: `${orb.y}%` }} aria-label={`Signal ${index + 1}`}><span /></div>
            ))}
            <div className="relay-player absolute z-20" style={{ left: `${player.x}%`, top: `${player.y}%` }} aria-label="Player" />
            {won && <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#050a12]/75 p-5 text-center backdrop-blur-sm"><div className="max-w-sm"><Sparkles className="mx-auto mb-3 h-8 w-8 text-cyan-300" /><h3 className="text-2xl font-bold text-white">Signal restored.</h3><p className="mt-2 text-sm text-slate-300">All systems online in {moves} moves.</p><button onClick={reset} className="mt-4 rounded-lg bg-cyan-300 px-4 py-2 text-sm font-bold text-slate-950">Run it again</button></div></div>}
            <span className="absolute bottom-4 left-5 z-10 font-mono text-[10px] uppercase tracking-[.18em] text-cyan-100/50">{won ? 'Mission complete' : 'WASD / arrow keys'}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 bg-[#0b1220] px-5 py-3 sm:px-6">
            <p className="text-xs leading-5 text-slate-400">A little movement, readable feedback, one clear objective. <span className="text-slate-500">Click the field to focus controls.</span></p>
            <div className="grid grid-cols-3 grid-rows-2 gap-1" aria-label="Touch controls">
              {directions.map(({ name, Icon, className }) => <button key={name} onClick={() => move(name)} aria-label={`Move ${name}`} className={`${className} flex h-9 w-10 items-center justify-center rounded-md border border-slate-700 bg-[#111c2e] text-slate-300 hover:border-cyan-400 hover:text-cyan-200 active:bg-cyan-400/20`}><Icon className="h-4 w-4" /></button>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
