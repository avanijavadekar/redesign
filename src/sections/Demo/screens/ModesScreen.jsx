import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Art from '../components/Art.jsx'
import { socialStories, socialPosts, growItems, growFilters, modeInfo } from '../demoData.js'
import styles from './ModesScreen.module.css'

const toggleItem = (list, setList, id) =>
  setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])

function Icon({ name, filled }) {
  const paths = {
    heart: 'M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.8 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.2 0 5.4 3.3 4.2 6.7C19.5 15.9 12 20.5 12 20.5z',
    bookmark: 'M6 3h12v18l-6-4.5L6 21z',
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

function SocialFeed() {
  const [seen, setSeen] = useState([])
  const [liked, setLiked] = useState([])
  const [saved, setSaved] = useState([])

  return (
    <>
      <ul className={styles.stories}>
        {socialStories.map((s) => (
          <li key={s.name}>
            <button
              type="button"
              className={`${styles.story} ${seen.includes(s.name) ? styles.seen : ''}`}
              onClick={() => !seen.includes(s.name) && setSeen([...seen, s.name])}
              aria-label={`View ${s.name}`}
            >
              <span className={styles.ring}><Art scene={s.scene} className={styles.avatar} /></span>
              <span className={styles.storyName}>{s.name}</span>
            </button>
          </li>
        ))}
      </ul>

      {socialPosts.map((p) => {
        const isLiked = liked.includes(p.id)
        const isSaved = saved.includes(p.id)
        return (
          <article key={p.id} className={styles.post}>
            <header className={styles.postHead}>
              <Art scene={p.scene} className={styles.mini} />
              <strong>{p.user}</strong>
            </header>
            <Art scene={p.scene} className={styles.postArt} />
            <div className={styles.actions}>
              <motion.button type="button" whileTap={{ scale: 1.3 }} aria-pressed={isLiked} aria-label="Like"
                className={isLiked ? styles.on : ''} onClick={() => toggleItem(liked, setLiked, p.id)}>
                <Icon name="heart" filled={isLiked} />
              </motion.button>
              <motion.button type="button" whileTap={{ scale: 1.3 }} aria-pressed={isSaved} aria-label="Save"
                className={`${styles.right} ${isSaved ? styles.on : ''}`} onClick={() => toggleItem(saved, setSaved, p.id)}>
                <Icon name="bookmark" filled={isSaved} />
              </motion.button>
            </div>
            <p className={styles.likes}>{p.likes + (isLiked ? 1 : 0)} likes</p>
            <p className={styles.caption}><strong>{p.user}</strong> {p.caption}</p>
          </article>
        )
      })}
    </>
  )
}

function GrowFeed() {
  const [filter, setFilter] = useState('All')
  const [saved, setSaved] = useState([])
  const items = filter === 'All' ? growItems : growItems.filter((i) => i.kind === filter)

  return (
    <>
      <div className={styles.chips} role="group" aria-label="Filter Grow Mode">
        {growFilters.map((f) => (
          <button key={f} type="button" className={styles.chip} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <ul className={styles.cards}>
        {items.map((i) => {
          const isSaved = saved.includes(i.id)
          return (
            <motion.li key={i.id} className={styles.card}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              <Art scene={i.scene} className={styles.thumb} />
              <div className={styles.cardText}>
                <p className={styles.kind}>{i.kind}</p>
                <h3 className={styles.cardTitle}>{i.title}</h3>
                <p className={styles.org}>{i.org}</p>
              </div>
              <button type="button" className={styles.save} aria-pressed={isSaved}
                onClick={() => toggleItem(saved, setSaved, i.id)}>
                {isSaved ? 'Saved' : 'Save'}
              </button>
            </motion.li>
          )
        })}
      </ul>
    </>
  )
}

export default function ModesScreen() {
  const [mode, setMode] = useState('social')

  return (
    <div className={`${styles.wrap} ${mode === 'grow' ? styles.grow : ''}`}>
      <header className={styles.top}>
        <span className={styles.wordmark}>Instagram</span>
        <div className={styles.toggle} role="tablist" aria-label="Choose mode">
          {['social', 'grow'].map((m) => (
            <button key={m} type="button" role="tab" aria-selected={mode === m}
              className={styles.toggleBtn} onClick={() => setMode(m)}>
              {mode === m && <motion.span layoutId="mode-pill" className={styles.pill} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className={styles.toggleLabel}>{m === 'social' ? 'Social' : 'Grow'}</span>
            </button>
          ))}
        </div>
      </header>

      <p className={styles.tagline}>{modeInfo[mode]}</p>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={mode}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}>
          {mode === 'social' ? <SocialFeed /> : <GrowFeed />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}