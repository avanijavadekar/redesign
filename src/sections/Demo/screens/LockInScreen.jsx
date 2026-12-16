import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Art from '../components/Art.jsx'
import styles from './LockInScreen.module.css'

// Sample study material. Nothing is uploaded or read: this is all pre-written.
const notes = [
  {
    id: 'cell', title: 'Biology: cell division', pages: '4 pages of notes', scene: 'stack',
    scenes: [
      { h: 'One cell, two cells', t: 'In mitosis, one cell divides into two identical daughter cells.' },
      { h: 'Remember PMAT', t: 'Prophase, Metaphase, Anaphase, Telophase. The four steps, in order.' },
      { h: 'Meiosis is different', t: 'Meiosis makes four cells, each with half the chromosomes.' },
    ],
    quiz: [
      { q: 'In which phase do chromosomes line up in the middle?', options: ['Prophase', 'Metaphase', 'Telophase'], answer: 1, why: 'Metaphase: chromosomes line up along the cell’s middle.' },
      { q: 'How many daughter cells does mitosis make?', options: ['Two', 'Three', 'Four'], answer: 0, why: 'Mitosis makes two identical cells.' },
      { q: 'What does meiosis produce?', options: ['Two identical cells', 'Four cells with half the chromosomes', 'One bigger cell'], answer: 1, why: 'Four cells, each with half the chromosomes.' },
    ],
    cards: [
      { front: 'What does PMAT stand for?', back: 'Prophase, Metaphase, Anaphase, Telophase' },
      { front: 'Mitosis in one line', back: 'One cell becomes two identical cells.' },
      { front: 'Meiosis in one line', back: 'One cell becomes four cells with half the chromosomes.' },
    ],
  },
  {
    id: 'econ', title: 'Economics: supply and demand', pages: '3 pages of notes', scene: 'wave',
    scenes: [
      { h: 'What people want', t: 'Demand is how much people want something at a given price. Higher price, usually less demand.' },
      { h: 'What sellers offer', t: 'Supply is how much sellers offer. Higher price, usually more supply.' },
      { h: 'Where they meet', t: 'The equilibrium price is where supply and demand are equal.' },
    ],
    quiz: [
      { q: 'If the price rises, demand usually…', options: ['Falls', 'Rises', 'Stays exactly the same'], answer: 0, why: 'Higher prices usually mean people want less.' },
      { q: 'Equilibrium is where…', options: ['Prices are lowest', 'Supply equals demand', 'Sellers earn most'], answer: 1, why: 'At equilibrium, supply equals demand.' },
      { q: 'Supply drops and demand stays the same. Price…', options: ['Falls', 'Rises', 'Cannot change'], answer: 1, why: 'Less supply for the same demand pushes the price up.' },
    ],
    cards: [
      { front: 'Define demand', back: 'How much people want something at a given price.' },
      { front: 'Define supply', back: 'How much sellers offer at a given price.' },
      { front: 'Define equilibrium', back: 'The price where supply equals demand.' },
    ],
  },
]

const steps = ['Reading your notes', 'Finding the key ideas', 'Writing a short script', 'Adding a quiz']
const views = [['reel', 'Reel'], ['quiz', 'Quiz'], ['cards', 'Cards']]

function ReelView({ note, onQuiz }) {
  const [i, setI] = useState(0)
  const s = note.scenes[i]
  const last = i === note.scenes.length - 1
  return (
    <div className={styles.reel}>
      <Art scene={note.scene} className={styles.reelArt} />
      <div className={styles.bars} aria-hidden="true">
        {note.scenes.map((_, n) => <span key={n} className={n <= i ? styles.barOn : ''} />)}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={i} className={styles.caption}
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          <p className={styles.scene}>Scene {i + 1} of {note.scenes.length}</p>
          <h3>{s.h}</h3>
          <p>{s.t}</p>
        </motion.div>
      </AnimatePresence>
      <div className={styles.reelBtns}>
        <button type="button" className={styles.ghost} disabled={i === 0} onClick={() => setI(i - 1)}>Back</button>
        <button type="button" className={styles.solid} onClick={() => (last ? onQuiz() : setI(i + 1))}>
          {last ? 'Take the quiz' : 'Next'}
        </button>
      </div>
    </div>
  )
}

function QuizView({ note, onCards }) {
  const [qi, setQi] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const q = note.quiz[qi]
  const done = qi >= note.quiz.length

  const pick = (n) => {
    if (picked !== null) return
    setPicked(n)
    if (n === q.answer) setScore(score + 1)
  }
  const restart = () => { setQi(0); setPicked(null); setScore(0) }

  if (done) {
    return (
      <div className={styles.panel}>
        <p className={styles.big}>{score}/{note.quiz.length}</p>
        <p>{score === note.quiz.length ? 'Locked in. Nothing missed.' : 'Nearly there. Revise the cards, then retry.'}</p>
        <div className={styles.reelBtns}>
          <button type="button" className={styles.ghost} onClick={restart}>Try again</button>
          <button type="button" className={styles.solid} onClick={onCards}>Revise cards</button>
        </div>
      </div>
    )
  }
  return (
    <div className={styles.panel}>
      <p className={styles.scene}>Question {qi + 1} of {note.quiz.length}</p>
      <h3 className={styles.q}>{q.q}</h3>
      <ul className={styles.options}>
        {q.options.map((o, n) => {
          const state = picked === null ? '' : n === q.answer ? styles.right : n === picked ? styles.wrong : ''
          return (
            <li key={o}>
              <button type="button" className={`${styles.option} ${state}`} disabled={picked !== null} onClick={() => pick(n)}>{o}</button>
            </li>
          )
        })}
      </ul>
      {picked !== null && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} role="status">
          <p className={styles.why}>{picked === q.answer ? 'Correct. ' : 'Not quite. '}{q.why}</p>
          <button type="button" className={styles.solid} onClick={() => { setQi(qi + 1); setPicked(null) }}>
            {qi === note.quiz.length - 1 ? 'See score' : 'Next question'}
          </button>
        </motion.div>
      )}
    </div>
  )
}

function CardsView({ note }) {
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const [known, setKnown] = useState([])
  const c = note.cards[i]
  const next = (gotIt) => {
    if (gotIt && !known.includes(i)) setKnown([...known, i])
    setFlip(false)
    setI((i + 1) % note.cards.length)
  }
  return (
    <div className={styles.panel}>
      <p className={styles.scene}>Card {i + 1} of {note.cards.length} · {known.length} known</p>
      <button type="button" className={`${styles.flash} ${flip ? styles.flipped : ''}`} onClick={() => setFlip(!flip)}
        aria-label={flip ? 'Show question' : 'Show answer'}>
        <span>{flip ? c.back : c.front}</span>
        <small>{flip ? 'Tap to flip back' : 'Tap to reveal'}</small>
      </button>
      <div className={styles.reelBtns}>
        <button type="button" className={styles.ghost} onClick={() => next(false)}>Again</button>
        <button type="button" className={styles.solid} onClick={() => next(true)}>Got it</button>
      </div>
    </div>
  )
}

export default function LockInScreen() {
  const [stage, setStage] = useState('pick')
  const [noteId, setNoteId] = useState(null)
  const [view, setView] = useState('reel')
  const [msg, setMsg] = useState('')
  const [step, setStep] = useState(0)
  const note = notes.find((n) => n.id === noteId)

  useEffect(() => {
    if (stage !== 'making') return
    const timers = steps.map((_, i) => setTimeout(() => setStep(i), i * 600))
    timers.push(setTimeout(() => { setView('reel'); setStage('ready') }, steps.length * 600))
    return () => timers.forEach(clearTimeout)
  }, [stage])

  if (stage === 'pick') {
    return (
      <div className={styles.wrap}>
        <h3 className={styles.title}>Lock In</h3>
        <p className={styles.sub}>Turn your notes into a Reel you can revise from.</p>
        <button type="button" className={styles.drop} onClick={() => setMsg('Real uploads are not wired up in this concept. Pick sample notes below.')}>
          <span aria-hidden="true">＋</span> Upload notes or a PDF
        </button>
        {msg && <p className={styles.msg} role="status">{msg}</p>}
        <p className={styles.label}>Or try sample notes</p>
        <ul className={styles.samples}>
          {notes.map((n) => (
            <li key={n.id}>
              <button type="button" className={styles.sample} aria-pressed={noteId === n.id} onClick={() => setNoteId(n.id)}>
                <Art scene={n.scene} className={styles.thumb} />
                <span><strong>{n.title}</strong><small>{n.pages}</small></span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className={styles.solid} disabled={!noteId} onClick={() => { setStep(0); setStage('making') }}>
          Generate Reel
        </button>
      </div>
    )
  }

  if (stage === 'making') {
    return (
      <div className={styles.wrap}>
        <h3 className={styles.title}>Making your Reel…</h3>
        <ul className={styles.steps} role="status">
          {steps.map((s, i) => (
            <li key={s} className={i <= step ? styles.stepOn : ''}><span aria-hidden="true">{i < step ? '✓' : i === step ? '…' : '·'}</span> {s}</li>
          ))}
        </ul>
        <p className={styles.msg}>Simulated: the Reel is pre-written, not generated.</p>
      </div>
    )
  }

  return (
    <div className={styles.wrap}>
      <header className={styles.head}>
        <div><p className={styles.scene}>Lock In</p><h3 className={styles.small}>{note.title}</h3></div>
        <button type="button" className={styles.link} onClick={() => setStage('pick')}>New notes</button>
      </header>
      <div className={styles.seg} role="tablist" aria-label="Learning mode">
        {views.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={view === id} className={styles.segBtn} onClick={() => setView(id)}>{label}</button>
        ))}
      </div>
      {view === 'reel' && <ReelView key={note.id} note={note} onQuiz={() => setView('quiz')} />}
      {view === 'quiz' && <QuizView key={note.id} note={note} onCards={() => setView('cards')} />}
      {view === 'cards' && <CardsView key={note.id} note={note} />}
    </div>
  )
}