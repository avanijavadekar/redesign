import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Art from '../components/Art.jsx'
import styles from './GrowthScreen.module.css'

// Sample data. Nothing is sent anywhere.
const openTo = ['Collaborations', 'Mentoring', 'Freelance']
const jobs = [
  { id: 1, title: 'Open call: junior illustrator', org: 'Studio Parallel · Remote', kind: 'Opportunity' },
  { id: 2, title: 'Mentor circle: first-year designers', org: 'Design Guild · Weekly', kind: 'Mentoring' },
  { id: 3, title: 'Summer internship: social media', org: 'Brightside Co. · Hybrid', kind: 'Opportunity' },
]
const requests = [
  { id: 1, name: 'Ritika', scene: 'sun', ask: 'Wants to team up on a zine about student life.' },
  { id: 2, name: 'Samar', scene: 'wave', ask: 'Looking for a designer for a study app prototype.' },
]
const startSkills = [
  { id: 1, name: 'Prototyping', level: 60 },
  { id: 2, name: 'User research', level: 35 },
  { id: 3, name: 'Public speaking', level: 20 },
]
const tabs = [['jobs', 'Opportunities'], ['collab', 'Collaborate'], ['skills', 'Skills']]

export default function GrowthScreen() {
  const [tab, setTab] = useState('jobs')
  const [showBadge, setShowBadge] = useState(true)
  const [sent, setSent] = useState([])
  const [replies, setReplies] = useState({})
  const [skills, setSkills] = useState(startSkills)

  const toggleSent = (id) => setSent(sent.includes(id) ? sent.filter((x) => x !== id) : [...sent, id])
  const practise = (id) => setSkills(skills.map((s) => (s.id === id ? { ...s, level: Math.min(100, s.level + 10) } : s)))

  return (
    <div className={styles.wrap}>
      <header className={styles.profile}>
        <Art scene="orbit" className={styles.avatar} />
        <div>
          <h3 className={styles.name}>Aarav Mehta</h3>
          <p className={styles.headline}>Product designer · learning in public</p>
        </div>
      </header>

      <div className={styles.openRow}>
        {showBadge ? openTo.map((o) => <span key={o} className={styles.tag}>{o}</span>) : <span className={styles.hidden}>Open-to badge is hidden</span>}
      </div>
      <label className={styles.switch}>
        <input type="checkbox" checked={showBadge} onChange={(e) => setShowBadge(e.target.checked)} />
        <span>Show “Open to” on my profile</span>
      </label>

      <div className={styles.seg} role="tablist" aria-label="Professional Growth">
        {tabs.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={styles.segBtn} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          {tab === 'jobs' && (
            <ul className={styles.list}>
              {jobs.map((j) => (
                <li key={j.id} className={styles.row}>
                  <div>
                    <p className={styles.kind}>{j.kind}</p>
                    <h4 className={styles.title}>{j.title}</h4>
                    <p className={styles.org}>{j.org}</p>
                  </div>
                  <button type="button" className={styles.btn} aria-pressed={sent.includes(j.id)} onClick={() => toggleSent(j.id)}>
                    {sent.includes(j.id) ? 'Interest sent' : 'I’m interested'}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {tab === 'collab' && (
            <>
              <ul className={styles.list}>
                {requests.map((r) => (
                  <li key={r.id} className={`${styles.row} ${styles.req}`}>
                    <Art scene={r.scene} className={styles.mini} />
                    <div>
                      <h4 className={styles.title}>{r.name}</h4>
                      <p className={styles.org}>{r.ask}</p>
                      {replies[r.id] ? (
                        <p className={styles.done} role="status">
                          {replies[r.id] === 'yes' ? 'Accepted. A shared project space opens.' : 'Declined. No message sent.'}
                        </p>
                      ) : (
                        <div className={styles.pair}>
                          <button type="button" className={styles.btn} onClick={() => setReplies({ ...replies, [r.id]: 'yes' })}>Accept</button>
                          <button type="button" className={styles.btnGhost} onClick={() => setReplies({ ...replies, [r.id]: 'no' })}>Not now</button>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <p className={styles.note}>Requests use preset replies. No open DMs from strangers.</p>
            </>
          )}

          {tab === 'skills' && (
            <ul className={styles.list}>
              {skills.map((s) => (
                <li key={s.id} className={styles.skill}>
                  <div className={styles.skillTop}>
                    <h4 className={styles.title}>{s.name}</h4>
                    <button type="button" className={styles.btnGhost} disabled={s.level >= 100} onClick={() => practise(s.id)}>
                      {s.level >= 100 ? 'Badge earned' : '+ Practise'}
                    </button>
                  </div>
                  <div className={styles.track} role="progressbar" aria-label={s.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.level}>
                    <motion.span className={styles.fill} animate={{ width: `${s.level}%` }} transition={{ duration: 0.3 }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}