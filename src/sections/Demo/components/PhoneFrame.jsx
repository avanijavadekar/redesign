import { useEffect, useRef, useState } from 'react'
import styles from './PhoneFrame.module.css'

// The bottom tabs jump between features, so the phone itself is also navigation.
const tabs = [
  { feature: 'modes', label: 'Home (Social & Grow Mode)' },
  { feature: 'explore', label: 'Reels (Tap & Explore)' },
  { feature: 'lockin', label: 'Create (Lock In)' },
  { feature: 'games', label: 'Games' },
  { feature: 'beyond', label: 'Profile (Beyond the Grid)' },
]

const icons = {
  modes: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  explore: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M3 9h18M9 3l3 6M15 3l3 6" />
      <path d="m10.5 13l4 2.5-4 2.5z" />
    </>
  ),
  lockin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  games: (
    <>
      <rect x="2.5" y="7" width="19" height="11" rx="5.5" />
      <path d="M7.5 10.5v4M5.5 12.5h4" />
      <circle cx="15.5" cy="11.5" r=".7" fill="currentColor" />
      <circle cx="17.5" cy="13.5" r=".7" fill="currentColor" />
    </>
  ),
  beyond: (
    <>
      <circle cx="12" cy="8.5" r="4" />
      <path d="M4 21c1-4.5 4-6.5 8-6.5s7 2 8 6.5" />
    </>
  ),
}

export default function PhoneFrame({ active, onNavigate, children }) {
  // Screens are designed 300px wide. On a narrower phone, scale the whole app down to match.
  const screenRef = useRef(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / 300))
    })
    observer.observe(screenRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={styles.phone}>
      <div className={styles.island} aria-hidden="true" />
      <div ref={screenRef} className={styles.screen} data-surface="cream">
        <div className={styles.status} aria-hidden="true">
          <span>9:41</span>
          <span className={styles.battery} />
        </div>
        <div className={styles.app} style={{ zoom: scale }}>
        <div className={styles.content}>{children}</div>
        <nav className={styles.tabs} aria-label="Demo app navigation">
          {tabs.map((t) => (
            <button
              key={t.feature}
              type="button"
              className={styles.tab}
              aria-label={t.label}
              title={t.label}
              aria-current={active === t.feature ? 'true' : undefined}
              onClick={() => onNavigate(t.feature)}
            >
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {icons[t.feature]}
              </svg>
            </button>
          ))}
        </nav>
        </div>
      </div>
    </div>
  )
}