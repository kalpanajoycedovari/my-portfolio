import type { ReactNode } from "react";

export function Star({ className = "" }: { className?: string }) {
  return <svg className={`star ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 0c1.6 8 4 10.4 12 12-8 1.6-10.4 4-12 12C10.4 16 8 13.6 0 12 8 10.4 10.4 8 12 0Z" /></svg>;
}

export function SocialMark({ type }: { type: "github" | "linkedin" }) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      {type === "github"
        ? <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.5-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16a10.77 10.77 0 0 1 5.62 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.73.8 1.16 1.8 1.16 3.03 0 4.33-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
        : <path d="M21 2H3c-.55 0-1 .45-1 1v18c0 .55.45 1 1 1h18c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1ZM8 19H5V9h3v10ZM6.5 7.6a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.1c0-2.8-3-2.6-3 0V19h-3V9h3v1.3c1.45-2.37 6-2.54 6 2.27V19Z" />}
    </svg>
  );
}

export function Badge({ id, text, fullCircle = false }: { id: string; text: string; fullCircle?: boolean }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const label = text.toUpperCase();
  // Reserve one average character advance for the seam between the last and first glyph.
  const trackLength = circumference * label.length / (label.length + 1);
  return (
    <span className="badge" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="badge-track">
        <path id={id} d={`M50 50 m-${radius} 0 a${radius} ${radius} 0 1 1 ${radius * 2} 0 a${radius} ${radius} 0 1 1 -${radius * 2} 0`} fill="none" />
        <text textLength={fullCircle ? trackLength : 248} lengthAdjust={fullCircle ? "spacing" : "spacingAndGlyphs"}>
          <textPath href={`#${id}`}>{label}</textPath>
        </text>
      </svg>
      <Star />
    </span>
  );
}

const covers: ReactNode[] = [
  <>
    <rect x="22" y="38" width="105" height="72" rx="12" className="art-paper" />
    <path d="M22 60h105M39 87h22m-22 8h35m55-20h52m-12-10 12 10-12 10" />
    <rect x="183" y="50" width="54" height="50" rx="11" className="art-indigo" />
    <path d="m198 75 7 7 16-16" className="art-light-line" />
    <circle cx="112" cy="42" r="9" className="art-coral" />
  </>,
  <>
    <rect x="51" y="22" width="159" height="105" rx="13" className="art-paper" />
    <rect x="67" y="42" width="126" height="21" rx="5" className="art-indigo" />
    <path d="M101 52h63" className="art-light-line" />
    <circle cx="82" cy="52" r="4" className="art-coral" />
    <circle cx="82" cy="80" r="4" /><circle cx="82" cy="103" r="4" />
    <path d="M101 80h75m-75 23h51" />
    <path d="M224 55v43m-8-35 8-8 8 8" />
  </>,
  <>
    <path d="M80 22h82l26 25v80H80Z" className="art-paper" />
    <path d="M161 22v28h27M102 62l5 5 9-11m-14 31 5 5 9-11m-14 31 5 5 9-11m11-45h37m-37 25h32m-32 25h23" />
    <circle cx="188" cy="105" r="23" className="art-coral" />
    <path d="m177 105 7 7 14-15" />
  </>,
];

export function Cover({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 260 150" className={`cover cover-${index}`} fill="none" aria-hidden="true">
      <g className="art-axis"><path d="M12 120 247 24M12 140 248 44" /></g>
      <g className="art-ink">{covers[index]}</g>
    </svg>
  );
}
