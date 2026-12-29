"use client";
import { useEffect, useRef, useState } from "react";
import TypeQuote from "./TypeQuote";

const css = `
.sk-stop .sk-limb, .sk-stop .sk-bob { animation: none; }
.sk-happy { opacity: 0; animation: sk-happy 12s step-end infinite; }
.sk-sad { animation: sk-sad 12s step-end infinite; }
@keyframes sk-happy { 0% { opacity: 0; } 40% { opacity: 1; } 66% { opacity: 0; } }
@keyframes sk-sad { 0% { opacity: 1; } 40% { opacity: 0; } 66% { opacity: 1; } }
.sk-walk { position: absolute; bottom: 24px; animation: sk-a 12s linear infinite; }
.sk-walk2 { position: absolute; bottom: 24px; animation: sk-b 12s linear infinite; }
.sk-bob { animation: sk-bob .5s ease-in-out infinite alternate; }
.sk-limb { animation: sk-swing 1s ease-in-out infinite alternate; }
.sk-back { animation-direction: alternate-reverse; }
.sk-arm { transform-origin: 30px 40px; }
.sk-leg { transform-origin: 30px 68px; }
.sk-hi { position: absolute; top: 4px; left: 50%; translate: -50%; animation: sk-hi 12s infinite; }
@keyframes sk-a { 0% { left: -80px; scale: .3; } 5% { scale: 1; } 40%, 65% { left: calc(50% - 80px); } 100% { left: 100%; } }
@keyframes sk-b { 0% { left: 100%; scale: .3; } 5% { scale: 1; } 40%, 65% { left: calc(50% + 8px); } 100% { left: -80px; } }
@keyframes sk-hi { 0%, 39% { opacity: 0; scale: .3; } 43%, 63% { opacity: 1; scale: 1; } 66%, 100% { opacity: 0; scale: .3; } }
@keyframes sk-bob { to { transform: translateY(-4px); } }
@keyframes sk-swing { from { transform: rotate(28deg); } to { transform: rotate(-28deg); } }
`;

function Skeleton({ color }: { color: string }) {
  return (
    <svg className="sk-bob drop-shadow-[0_0_10px_rgba(168,85,247,0.6)]" width="72" height="132" viewBox="0 0 60 110"
      fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path className="sk-limb sk-arm sk-back" d="M30 40 L26 54 L32 66" opacity=".5" />
      <path className="sk-limb sk-leg" d="M30 68 L28 86 L30 105 L38 105" opacity=".5" />
      <circle cx="31" cy="17" r="13" fill={color} />
      <g className="sk-sad" stroke="none" fill="#09090b"><circle cx="32" cy="15" r="3" /><circle cx="40" cy="15" r="2.5" /><rect x="33" y="24" width="8" height="2" /></g>
      <g className="sk-happy" stroke="#09090b" strokeWidth="2"><path d="M29 15 q3 -4 6 0 M37 15 q3 -4 6 0" /><path d="M30 21 q6 11 13 0 Z" fill="#09090b" /></g>
      <path d="M30 31 V68 M20 41 Q30 37 40 41 M21 49 Q30 45 39 49 M23 57 Q30 53 37 57 M23 68 H37" />
      <path className="sk-limb sk-leg sk-back" d="M30 68 L32 86 L30 105 L38 105" />
      <path className="sk-limb sk-arm" d="M30 40 L34 54 L40 66" />
    </svg>
  );
}

export default function WalkingSkeleton() {
  const audio = useRef<AudioContext | null>(null);
  const muted = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [isMuted, setIsMuted] = useState(false);
  const [meet, setMeet] = useState(false);
  const stops = useRef<ReturnType<typeof setTimeout>[]>([]);

  // ang browser mo-tugot og tunog human ra sa unang click
  useEffect(() => {
    const unlock = () => {
      audio.current ??= new AudioContext();
      audio.current.resume();
    };
    window.addEventListener("pointerdown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      clearTimeout(timer.current);
      stops.current.forEach(clearTimeout);
      audio.current?.close();
      audio.current = null;
    };
  }, []);

  function beep(notes: number[]) {
    const ctx = audio.current;
    if (!ctx || ctx.state !== "running" || muted.current) return;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + i * 0.12;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, t + 0.1);
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    });
  }

  // "pop" inig gawas, "hihi" inig sugat (40% sa 12s)
  function cycle(e: React.AnimationEvent) {
    if (e.target !== e.currentTarget) return;
    beep([300, 500]);
    stops.current.forEach(clearTimeout);
    setMeet(false);
    // hunong ang tiil gikan 40% hangtod 65% sa 12s
    stops.current = [setTimeout(() => setMeet(true), 4800), setTimeout(() => setMeet(false), 7800)];
    clearTimeout(timer.current);
    timer.current = setTimeout(() => beep([600, 800, 600, 900]), 4800);
  }

  return (
    <div className="flex flex-1 flex-col justify-center gap-4">
      <style>{css}</style>
      <div className={`relative h-48 overflow-hidden ${meet ? "sk-stop" : ""}`}>
        <div className="absolute inset-x-0 bottom-6 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
        <div className="sk-walk" onAnimationStart={cycle} onAnimationIteration={cycle}>
          <Skeleton color="#e4e4e7" />
        </div>
        <div className="sk-walk2">
          <div className="-scale-x-100"><Skeleton color="#f0abfc" /></div>
        </div>
        <span className="sk-hi rounded-full bg-violet-600 px-3 py-1 text-sm font-bold text-white">Hahaha! 🤝</span>
        <button type="button" aria-label="Sound on or off" className="absolute right-0 top-0 text-lg"
          onClick={() => { muted.current = !muted.current; setIsMuted(muted.current); }}>
          {isMuted ? "🔇" : "🔊"}
        </button>
      </div>
      <TypeQuote />
    </div>
  );
}