import { useEffect, useId, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

/* ---------- motion helpers ---------------------------------------- */
export function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Counts 0 → to once. Still (final value at once) under reduced motion or Motion off. */
export function CountUp({ to, motion, delay = 600, dur = 1100, format }: { to: number; motion: boolean; delay?: number; dur?: number; format?: (n: number) => string }) {
  const still = !motion || prefersReduced();
  const [v, setV] = useState(still ? to : 0);
  useEffect(() => {
    if (still) { setV(to); return; }
    let raf = 0; let start = 0;
    const t = window.setTimeout(() => {
      const step = (ts: number) => {
        if (!start) start = ts;
        const p = Math.min(1, (ts - start) / dur);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [to, still, delay, dur]);
  const f = format ?? ((n: number) => n.toLocaleString('en-US'));
  return (<><span aria-hidden="true">{f(v)}</span><span className="sr">{f(to)}</span></>);
}

export const rv = (i: number): CSSProperties => ({ ['--i' as string]: i });

/* ---------- ornaments ---------------------------------------------- */
export function Filigree() {
  const corner = (
    <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M1.5 33V1.5H33" strokeWidth="1" />
      <path d="M6 28V10.5C6 8 8 6 10.5 6H28" strokeWidth="1" opacity=".75" />
      <path d="M10.5 10.5c5 0 6 6 2 6-3 0-3-3.5-.5-3.5" strokeWidth="1" />
      <rect x="1" y="1" width="5" height="5" transform="rotate(45 3.5 3.5)" fill="currentColor" stroke="none" />
      <rect x="26.5" y="4.5" width="3" height="3" transform="rotate(45 28 6)" fill="currentColor" stroke="none" />
      <rect x="4.5" y="26.5" width="3" height="3" transform="rotate(45 6 28)" fill="currentColor" stroke="none" />
    </svg>
  );
  return (<>{(['tl', 'tr', 'bl', 'br'] as const).map((k) => <span key={k} className={`filigree ${k}`}>{corner}</span>)}</>);
}

export const Etched = ({ dia = false, fade = false }: { dia?: boolean; fade?: boolean }) => (
  <div className={`etched${dia ? ' dia' : ''}${fade ? ' fade' : ''}`} aria-hidden="true" />
);

export function HexMark({ size = 28 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8e3a3" /><stop offset=".5" stopColor="#e3b341" /><stop offset="1" stopColor="#b98a24" /></linearGradient>
      </defs>
      <polygon points="16,1.5 28.5,8.75 28.5,23.25 16,30.5 3.5,23.25 3.5,8.75" fill="#0a0a0c" stroke={`url(#${id})`} strokeWidth="1.6" />
      <polygon points="16,8 22.9,12 22.9,20 16,24 9.1,20 9.1,12" fill={`url(#${id})`} />
      <polygon points="16,8 22.9,12 16,16 9.1,12" fill="#fff6d8" opacity=".35" />
    </svg>
  );
}

/* ---------- grade seals ------------------------------------------- */
export function Seal({ g, label, tone, i = 0, showLabel = true }: { g: string; label: string; tone: string; i?: number; showLabel?: boolean }) {
  return (
    <div className="seal-wrap" style={rv(i)}>
      <div className={`seal${tone === 'gold' ? ' gold' : ''}`} style={rv(i)} role="img" aria-label={`${label}: grade ${g}`}>
        <span className="seal-ring" />
        <span className="seal-core" style={rv(i)} />
        <span className="seal-g" aria-hidden="true">{g}</span>
      </div>
      {showLabel && <span className="seal-lab">{label}</span>}
    </div>
  );
}

export function SealTrio({ grades, size, labels = true, className = '' }: { grades: readonly { g: string; label: string; tone: string }[]; size?: number; labels?: boolean; className?: string }) {
  return (
    <div className={`seals ${className}`} style={size ? ({ ['--seal' as string]: `${size}px` }) : undefined}>
      {grades.map((x, i) => <Seal key={x.label} {...x} i={i} showLabel={labels} />)}
    </div>
  );
}

/* ---------- meters ------------------------------------------------- */
export function Segments({ n, done, cur }: { n: number; done: number; cur?: number }) {
  return (
    <div className="segs well" style={{ ['--n' as string]: n }} aria-hidden="true">
      {Array.from({ length: n }, (_, k) => (
        <i key={k} className={k < done ? 'on' : k === cur ? 'cur' : ''} style={{ ['--k' as string]: k }} />
      ))}
    </div>
  );
}

export function Trough({ v, pins }: { v: number; pins?: { at: number; label: string; s?: boolean }[] }) {
  return (
    <div className="trough well" aria-hidden="true">
      <div className="trough-fill rv" style={{ ['--v' as string]: `${v}%`, ['--i' as string]: 6 }} />
      <div className="trough-ticks" />
      {pins?.map((p) => (
        <span key={p.label} className={`trough-pin${p.s ? ' s' : ''}`} style={{ ['--at' as string]: `${p.at}%` }}><b>{p.label}</b></span>
      ))}
    </div>
  );
}

/** 1.0 readiness: four status arcs, pending arcs hatched so state is not colour-only. */
export function ReadinessRing({ size = 76, ready, total, tones }: { size?: number; ready: number; total: number; tones: readonly string[] }) {
  const id = useId();
  const r = 29, c = 2 * Math.PI * r, seg = c / tones.length, gap = 5;
  const col: Record<string, string> = { good: '#199e70', warn: '#c98500', pending: `url(#${id}h)` };
  return (
    <svg className="ring" width={size} height={size} viewBox="0 0 80 80" aria-hidden="true" style={{ flex: 'none' }}>
      <defs>
        <pattern id={`${id}h`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="4" height="4" fill="#121116" /><rect width="1.4" height="4" fill="#4a4652" />
        </pattern>
      </defs>
      <circle cx="40" cy="40" r="37" fill="none" stroke="#3a3322" strokeWidth="1" />
      {Array.from({ length: 32 }, (_, k) => {
        const a = (k / 32) * Math.PI * 2;
        const r1 = 37, r2 = k % 8 === 0 ? 33 : 35;
        return <line key={k} x1={40 + Math.sin(a) * r1} y1={40 - Math.cos(a) * r1} x2={40 + Math.sin(a) * r2} y2={40 - Math.cos(a) * r2} stroke="#b98a24" strokeOpacity={k % 8 === 0 ? .8 : .35} strokeWidth="1" />;
      })}
      <circle cx="40" cy="40" r={r} fill="none" stroke="#050506" strokeWidth="9" />
      <g transform="rotate(-90 40 40)">
        {tones.map((t, k) => (
          <circle key={k} cx="40" cy="40" r={r} fill="none" stroke={col[t]} strokeWidth="7"
            strokeDasharray={`${seg - gap} ${c - seg + gap}`} strokeDashoffset={-(k * seg + gap / 2)} />
        ))}
      </g>
      <text x="40" y="45" textAnchor="middle" fontSize="15" fill="#f3eee4" fontWeight="500">{ready}/{total}</text>
    </svg>
  );
}

/** Small progress dial for tool rows. */
export function MiniDial({ value, max, size = 56, children }: { value: number; max: number; size?: number; children?: ReactNode }) {
  const id = useId();
  const r = 22, c = 2 * Math.PI * r, p = max ? value / max : 0;
  return (
    <span style={{ position: 'relative', width: size, height: size, flex: 'none', display: 'grid', placeItems: 'center' }}>
      <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8e3a3" /><stop offset=".5" stopColor="#e3b341" /><stop offset="1" stopColor="#b98a24" /></linearGradient></defs>
        <circle cx="28" cy="28" r="27" fill="none" stroke="#3a3322" />
        <circle cx="28" cy="28" r={r} fill="none" stroke="#050506" strokeWidth="6" />
        {p > 0 && <circle className="arc-draw" cx="28" cy="28" r={r} fill="none" stroke={`url(#${id})`} strokeWidth="5" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90 28 28)" style={{ ['--len' as string]: c * p }} />}
      </svg>
      <span style={{ position: 'relative' }}>{children}</span>
    </span>
  );
}

/** Q's hero instrument: defence % on an engraved bezel with A and S threshold pins. */
export function ReliquaryRing({ value, aFrom, sFrom, motion }: { value: number; aFrom: number; sFrom: number; motion: boolean }) {
  const id = useId();
  const C = 118, r = 84, c = 2 * Math.PI * r;
  const pt = (pct: number, rad: number) => { const a = (pct / 100) * Math.PI * 2; return [C + Math.sin(a) * rad, C - Math.cos(a) * rad]; };
  return (
    <svg viewBox="0 0 236 236" width="100%" height="100%" aria-hidden="true" className="ring">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0c0" /><stop offset=".35" stopColor="#e3b341" /><stop offset="1" stopColor="#9c7418" /></linearGradient>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d5340" /><stop offset=".5" stopColor="#1a170f" /><stop offset="1" stopColor="#3a3322" /></linearGradient>
        <radialGradient id={`${id}w`} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#25222a" /><stop offset=".6" stopColor="#100f13" /><stop offset="1" stopColor="#060608" /></radialGradient>
      </defs>
      <circle cx={C} cy={C} r="116" fill="none" stroke={`url(#${id}m)`} strokeWidth="4" />
      <circle cx={C} cy={C} r="113" fill="none" stroke="#000" strokeWidth="1" />
      <circle cx={C} cy={C} r="106" fill={`url(#${id}w)`} stroke="#3a3322" strokeWidth="1" />
      {Array.from({ length: 50 }, (_, k) => {
        const major = k % 5 === 0;
        const [x1, y1] = pt(k * 2, 104); const [x2, y2] = pt(k * 2, major ? 96 : 100);
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={major ? '#d9ab3e' : '#8a7a58'} strokeOpacity={major ? .9 : .5} strokeWidth={major ? 1.4 : 1} />;
      })}
      <circle cx={C} cy={C} r={r} fill="none" stroke="#050506" strokeWidth="14" />
      <circle cx={C} cy={C} r={r} fill="none" stroke="#000" strokeWidth="15" strokeOpacity=".4" />
      <circle className={motion ? 'arc-draw' : ''} cx={C} cy={C} r={r} fill="none" stroke={`url(#${id}g)`} strokeWidth="11"
        strokeDasharray={`${c * value / 100} ${c}`} transform={`rotate(-90 ${C} ${C})`} style={{ ['--len' as string]: c * value / 100 }} />
      {[{ at: aFrom, l: 'A' }, { at: sFrom, l: 'S' }].map(({ at, l }) => {
        const [x1, y1] = pt(at, r - 10); const [x2, y2] = pt(at, r + 10); const [tx, ty] = pt(at, r - 22);
        return (<g key={l}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#000" strokeWidth="4" />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={l === 'S' ? '#f6dc92' : '#cfc8bb'} strokeWidth="2" />
          <text x={tx} y={ty + 4} textAnchor="middle" fontSize="11" fill={l === 'S' ? '#e3b341' : '#b9b3a9'} fontFamily="Geist Mono" fontWeight="500">{l}</text>
        </g>);
      })}
    </svg>
  );
}
