import { useId } from 'react'
import styles from './Logo.module.css'

// Code-drawn placeholder until the painted artwork is ready
export default function Logo({ className = '', animate = false }) {
  const id = useId()

  return (
    <svg
      className={`${styles.logo} ${animate ? styles.animate : ''} ${className}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="5" />
      </filter>
      <g filter={`url(#${id})`}>
        <rect className={styles.under} x="13" y="11" width="76" height="76" rx="24" pathLength="1" />
        <rect className={styles.frame} x="11" y="13" width="76" height="76" rx="24" pathLength="1" />
        <circle className={styles.lens} cx="49" cy="52" r="18" pathLength="1" />
        <circle className={styles.dot} cx="69" cy="31" r="6" />
      </g>
    </svg>
  )
}