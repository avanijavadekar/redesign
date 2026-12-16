// Simple illustrated placeholders drawn with our palette. No image files needed.
const scenes = {
  hills: (
    <>
      <rect width="100" height="100" fill="var(--c-peach)" />
      <circle cx="68" cy="34" r="16" fill="var(--c-cream)" />
      <path d="M0 70 Q25 48 50 66 T100 60 V100 H0Z" fill="var(--c-rose)" />
      <path d="M0 82 Q30 64 60 80 T100 76 V100 H0Z" fill="var(--c-violet)" />
      <path d="M0 92 Q40 80 100 90 V100 H0Z" fill="var(--c-ink)" />
    </>
  ),
  orbit: (
    <>
      <rect width="100" height="100" fill="var(--c-ink)" />
      <circle cx="50" cy="50" r="26" fill="var(--c-magenta)" />
      <ellipse cx="50" cy="50" rx="42" ry="12" fill="none" stroke="var(--c-cream)" strokeWidth="1.6" transform="rotate(-20 50 50)" />
      <circle cx="18" cy="32" r="3.5" fill="var(--c-coral)" />
      <circle cx="82" cy="70" r="3" fill="var(--c-peach)" />
      <circle cx="76" cy="20" r="2" fill="var(--c-cream)" />
    </>
  ),
  bloom: (
    <>
      <rect width="100" height="100" fill="var(--c-violet)" />
      {[0, 60, 120, 180, 240, 300].map((r, i) => (
        <ellipse key={r} cx="50" cy="30" rx="9" ry="19" transform={`rotate(${r} 50 50)`}
          fill={['var(--c-rose)', 'var(--c-coral)', 'var(--c-peach)'][i % 3]} />
      ))}
      <circle cx="50" cy="50" r="9" fill="var(--c-ink)" />
      <circle cx="50" cy="50" r="3" fill="var(--c-cream)" />
    </>
  ),
  stack: (
    <>
      <rect width="100" height="100" fill="var(--c-coral)" />
      <circle cx="78" cy="24" r="11" fill="var(--c-peach)" />
      <rect x="16" y="62" width="68" height="11" rx="2.5" fill="var(--c-ink)" />
      <rect x="22" y="50" width="54" height="11" rx="2.5" fill="var(--c-violet)" />
      <rect x="14" y="38" width="60" height="11" rx="2.5" fill="var(--c-cream)" transform="rotate(-6 44 43)" />
      <path d="M20 22 q6 -8 12 0 t12 0" fill="none" stroke="var(--c-cream)" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  wave: (
    <>
      <rect width="100" height="100" fill="var(--c-violet)" />
      <circle cx="76" cy="22" r="10" fill="var(--c-cream)" />
      <path d="M0 42 Q15 27 30 42 T60 42 T100 42 V100 H0Z" fill="var(--c-rose)" />
      <path d="M0 60 Q15 45 30 60 T60 60 T100 60 V100 H0Z" fill="var(--c-coral)" />
      <path d="M0 78 Q15 63 30 78 T60 78 T100 78 V100 H0Z" fill="var(--c-peach)" />
    </>
  ),
  cup: (
    <>
      <rect width="100" height="100" fill="var(--c-night)" />
      <circle cx="50" cy="52" r="36" fill="var(--c-cream)" />
      <path d="M30 50 H70 V62 Q70 78 50 78 Q30 78 30 62Z" fill="var(--c-rose)" />
      <path d="M70 55 Q83 55 81 65 Q79 73 69 71" fill="none" stroke="var(--c-rose)" strokeWidth="4" strokeLinecap="round" />
      <path d="M42 43 Q37 35 43 28 M55 43 Q50 35 56 26" fill="none" stroke="var(--c-ink)" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="50" cy="81" rx="27" ry="3" fill="var(--c-ink)" />
    </>
  ),
  laptop: (
    <>
      <rect width="100" height="100" fill="var(--c-night)" />
      <circle cx="28" cy="28" r="22" fill="var(--c-magenta)" />
      <rect x="22" y="32" width="56" height="36" rx="3" fill="var(--c-cream)" />
      <rect x="26" y="36" width="48" height="28" rx="1.5" fill="var(--c-ink)" />
      <circle cx="40" cy="50" r="6" fill="var(--c-rose)" />
      <rect x="52" y="44" width="16" height="4" rx="2" fill="var(--c-coral)" />
      <rect x="52" y="52" width="10" height="4" rx="2" fill="var(--c-peach)" />
      <rect x="14" y="70" width="72" height="5" rx="2.5" fill="var(--c-cream)" />
    </>
  ),
  sun: (
    <>
      <rect width="100" height="100" fill="var(--c-rose)" />
      <circle cx="50" cy="56" r="27" fill="var(--c-peach)" />
      {[60, 67, 74].map((y) => (
        <rect key={y} x="20" y={y} width="60" height="3" fill="var(--c-rose)" />
      ))}
      <rect y="80" width="100" height="20" fill="var(--c-ink)" />
      <circle cx="18" cy="20" r="2" fill="var(--c-cream)" />
      <circle cx="84" cy="30" r="2.5" fill="var(--c-cream)" />
    </>
  ),
}

export default function Art({ scene = 'orbit', className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {scenes[scene] ?? scenes.orbit}
    </svg>
  )
}