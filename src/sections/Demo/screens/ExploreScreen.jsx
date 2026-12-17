import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Art from '../components/Art.jsx'
import useKept from './useKept.js'
import s from './Reels.module.css'

// Sample places and products. None are real.
const tags = [
  { id: 'place', kind: 'Place', label: 'Fig & Fern Café', top: '16%', left: '8%', save: 'Save place',
    rows: [['Area', 'Old Town, by the clock tower'], ['Open', '8 am to 9 pm daily'], ['Good for', 'Quiet study, window seats']] },
  { id: 'product', kind: 'Product', label: 'Speckled mug', top: '26%', left: '45%', save: 'Save product',
    rows: [['Maker', 'Clayhouse Studio'], ['Price', '₹650 (sample)'], ['Details', 'Hand-thrown, 300 ml']] },
  { id: 'info', kind: 'Context', label: 'What is pour-over?', top: '36%', left: '12%', save: 'Save note',
    rows: [['Method', 'Hot water poured slowly through ground coffee'], ['Time', 'About 3 minutes'], ['Why', 'Gives a lighter, clearer cup']] },
]

export default function ExploreScreen() {
  const [openId, setOpenId] = useState(null)
  const [show, setShow] = useState(true)
  const [saved, setSaved] = useKept('savedTags', [])
  const tag = tags.find((t) => t.id === openId)
  const isSaved = tag && saved.includes(tag.id)

  return (
    <div className={s.reel}>
      <Art scene="cup" className={s.video} />
      <div className={s.top}>
        <h3>Reels</h3>
        <button type="button" aria-pressed={show} onClick={() => { setShow(!show); setOpenId(null) }}>
          Tags {show ? 'on' : 'off'}
        </button>
      </div>

      {show && tags.map((t) => (
        <button key={t.id} type="button" className={s.tag} style={{ top: t.top, left: t.left }}
          aria-expanded={openId === t.id} onClick={() => setOpenId(openId === t.id ? null : t.id)}>
          <span aria-hidden="true" />{t.label}
        </button>
      ))}

      {!tag && <p className={s.caption}><strong>zoya.z</strong> A slow Sunday, one cup at a time. Tap a tag to explore.</p>}

      <AnimatePresence>
        {tag && (
          <motion.div className={s.sheet} role="dialog" aria-label={tag.label}
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.25 }}>
            <div className={s.between}>
              <span className={s.kind}>{tag.kind}</span>
              <button type="button" className={s.link} onClick={() => setOpenId(null)}>Close</button>
            </div>
            <h4>{tag.label}</h4>
            <dl>{tag.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <button type="button" className={s.primary} aria-pressed={isSaved}
              onClick={() => setSaved(isSaved ? saved.filter((x) => x !== tag.id) : [...saved, tag.id])}>
              {isSaved ? 'Saved ✓' : tag.save}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
