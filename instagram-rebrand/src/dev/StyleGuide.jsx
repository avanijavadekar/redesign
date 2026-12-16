import { useState } from 'react'
import Button from '../components/Button/Button.jsx'
import styles from './StyleGuide.module.css'

const colours = ['ink', 'violet', 'rose', 'coral', 'cream', 'night', 'magenta', 'peach']

export default function StyleGuide() {
  const [surface, setSurface] = useState('cream')
  const next = surface === 'cream' ? 'ink' : 'cream'

  return (
    <main data-surface={surface} className={`grid ${styles.page}`}>
      <h1 className={styles.title}>Foundation check</h1>

      <div className={styles.intro}>
        <p className={styles.quote}>Instrument Serif is for the occasional pull quote.</p>
        <p>DM Sans carries body text and the interface. Headlines use Bricolage Grotesque.</p>
        <Button onClick={() => setSurface(next)}>Switch to {next} surface</Button>
      </div>

      <ul className={styles.swatches}>
        {colours.map((name) => (
          <li key={name}>
            <span className={styles.chip} style={{ background: `var(--c-${name})` }} />
            {name}
          </li>
        ))}
      </ul>
    </main>
  )
}
