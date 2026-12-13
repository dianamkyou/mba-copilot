'use client';

import { useEffect, useState } from 'react';

type Phase = 'morning' | 'afternoon' | 'evening' | 'night';

const PHASES: Phase[] = ['morning', 'afternoon', 'evening', 'night'];
const EMOJI: Record<Phase, string> = {
  morning: '🌅',
  afternoon: '☀️',
  evening: '🌇',
  night: '🌙',
};

/** Which part of the day the viewer's own clock says it is. */
export function phaseForHour(hour: number): Phase {
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
}

// Fixed star positions (percent), so the sky looks the same on every visit.
const STARS = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 55,
  size: 2 + (i % 3),
  delay: (i % 7) * 0.6,
}));

export default function SkyBackground() {
  const [phase, setPhase] = useState<Phase | null>(null);
  // null = follow the clock; a phase = the student is previewing one.
  const [override, setOverride] = useState<Phase | null>(null);

  // Follow the clock, and re-check every minute so the sky changes while the page is open.
  useEffect(() => {
    const tick = () => setPhase(phaseForHour(new Date().getHours()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  const current = override ?? phase;

  // The colour theme lives on <html> so every part of the site can use it.
  useEffect(() => {
    if (current) document.documentElement.dataset.phase = current;
  }, [current]);

  if (!current) return null;

  const cycle = () => {
    const next = PHASES[(PHASES.indexOf(current) + 1) % PHASES.length];
    setOverride(next);
  };

  return (
    <>
      <div className="sky" aria-hidden="true">
        <div className="sky-orb" />

        {STARS.map((s, i) => (
          <span
            key={i}
            className="sky-star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}

        <svg className="sky-cloud sky-cloud-1" viewBox="0 0 200 70">
          <path d="M30 60 Q8 60 10 42 Q12 26 34 28 Q40 6 70 10 Q92 -2 112 18 Q140 8 152 32 Q184 30 186 50 Q188 62 168 62 Z" />
        </svg>
        <svg className="sky-cloud sky-cloud-2" viewBox="0 0 200 70">
          <path d="M30 60 Q8 60 10 42 Q12 26 34 28 Q40 6 70 10 Q92 -2 112 18 Q140 8 152 32 Q184 30 186 50 Q188 62 168 62 Z" />
        </svg>
        <svg className="sky-cloud sky-cloud-3" viewBox="0 0 200 70">
          <path d="M30 60 Q8 60 10 42 Q12 26 34 28 Q40 6 70 10 Q92 -2 112 18 Q140 8 152 32 Q184 30 186 50 Q188 62 168 62 Z" />
        </svg>

        <svg
          className="sky-hills"
          viewBox="0 0 1440 400"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            className="hill hill-1"
            d="M0 210 Q220 120 460 190 T900 170 T1440 150 L1440 400 L0 400 Z"
          />
          <path
            className="hill hill-2"
            d="M0 280 Q260 200 520 260 T1040 240 T1440 250 L1440 400 L0 400 Z"
          />

          {/* Little house on the front hill, with a glowing window and chimney smoke */}
          <g transform="translate(1070 188)">
            <circle className="smoke smoke-1" cx="49" cy="-12" r="5" />
            <circle className="smoke smoke-2" cx="49" cy="-12" r="4" />
            <rect className="house-chimney" x="44" y="-6" width="9" height="22" rx="1" />
            <rect className="house-wall" x="0" y="20" width="70" height="46" rx="3" />
            <path className="house-roof" d="M-8 24 L35 -8 L78 24 Z" />
            <rect className="house-window" x="12" y="34" width="16" height="16" rx="2" />
            <rect className="house-window" x="42" y="34" width="16" height="16" rx="2" />
            <rect className="house-door" x="31" y="46" width="9" height="20" rx="1.5" />
          </g>

          <path
            className="hill hill-3"
            d="M0 340 Q300 280 600 330 T1200 320 T1440 330 L1440 400 L0 400 Z"
          />
        </svg>
      </div>

      <button
        type="button"
        onClick={cycle}
        className="sky-toggle"
        title="Preview a different time of day"
        aria-label={`Time of day: ${current}. Click to preview the next one.`}
      >
        {EMOJI[current]}
      </button>
    </>
  );
}
