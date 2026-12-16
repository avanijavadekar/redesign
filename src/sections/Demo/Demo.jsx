import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import PhoneFrame from './components/PhoneFrame.jsx'
import Placeholder from './screens/Placeholder.jsx'
import screens from './screens/index.js'
import { features } from './demoData.js'
import styles from './Demo.module.css'

export default function Demo() {
  const [activeId, setActiveId] = useState('modes')
  const index = features.findIndex((f) => f.id === activeId)
  const active = features[index]
  const Screen = screens[activeId] ?? Placeholder
  const firstRender = useRef(true)

  const step = (dir) => setActiveId(features[(index + dir + features.length) % features.length].id)

  // On small screens the selector scrolls sideways: keep the chosen feature in view.
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    if (window.matchMedia('(max-width: 61.99rem)').matches) {
      document.getElementById(`feature-${activeId}`)
        ?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    }
  }, [activeId])

  return (
    <section id="demo" data-surface="ink" className={styles.demo} aria-labelledby="demo-title">
      <div className={`grid ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>The product</p>
          <h2 id="demo-title" className={styles.title}>Nine ideas, <em>one</em> account.</h2>
        </div>

        <div className={styles.selector}>
          <nav aria-label="Features">
            <ol className={styles.list}>
              {features.map((f) => (
                <li key={f.id}>
                  <button type="button" id={`feature-${f.id}`} className={styles.item}
                    aria-current={f.id === activeId ? 'true' : undefined}
                    onClick={() => setActiveId(f.id)}>
                    <span className={styles.num}>{f.num}</span>
                    <span className={styles.name}>{f.name}</span>
                    {f.id === activeId && (
                      <motion.span layoutId="feature-marker" className={styles.marker}
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                    )}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.caption} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                <p className={styles.blurb}>{active.blurb}</p>
                <p className={styles.hint}>Try it: {active.hint}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className={styles.steps}>
            <button type="button" className={styles.step} onClick={() => step(-1)}>← Previous</button>
            <button type="button" className={styles.step} onClick={() => step(1)}>Next →</button>
          </div>

          <p className={styles.legal}>Unofficial redesign concept. Not affiliated with or endorsed by Meta.</p>
        </div>

        <div className={styles.stage}>
          <span className={`${styles.blob} ${styles.blobA}`} aria-hidden="true" />
          <span className={`${styles.blob} ${styles.blobB}`} aria-hidden="true" />
          <span className={`${styles.blob} ${styles.blobC}`} aria-hidden="true" />

          <p className={styles.badge}><span className={styles.dot} aria-hidden="true" /> Simulated demo</p>

          <PhoneFrame active={activeId} onNavigate={setActiveId}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={activeId} className={styles.scroll} data-lenis-prevent
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}>
                <Screen feature={active} />
              </motion.div>
            </AnimatePresence>
          </PhoneFrame>

          <p className={styles.note}>Sample data. Nothing is saved or sent.</p>
        </div>
      </div>
    </section>
  )
}