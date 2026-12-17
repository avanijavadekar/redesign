import { useState } from 'react'
import Art from '../components/Art.jsx'
import useKept from './useKept.js'
import s from './Personal.module.css'

const people = ['Maya', 'Kabir', 'Zoya', 'Dev', 'Ritika', 'Samar', 'Mum', 'Dad']
const colours = ['--c-rose', '--c-violet', '--c-coral', '--c-magenta', '--c-ink']
const start = [
  { id: 1, name: 'Close Friends', members: ['Maya', 'Kabir'] },
  { id: 2, name: 'College', members: ['Zoya', 'Dev', 'Kabir', 'Ritika'] },
  { id: 3, name: 'Family', members: ['Mum', 'Dad'] },
]
const colour = (i) => ({ background: `var(${colours[i % colours.length]})` })

export default function CirclesScreen() {
  const [circles, setCircles] = useKept('circles', start)
  const [chosen, setChosen] = useKept('audience', [1])
  const [skipped, setSkipped] = useKept('skipped', [])
  const [view, setView] = useState('story')
  const [open, setOpen] = useState(null)
  const [name, setName] = useState('')
  const [sent, setSent] = useState('')

  const picked = circles.filter((c) => chosen.includes(c.id))
  const reach = [...new Set(picked.flatMap((c) => c.members))]
  const viewers = reach.filter((p) => !skipped.includes(p))
  const label = picked.map((c) => c.name).join(' + ') || 'No circle yet'
  const flip = (list, x) => (list.includes(x) ? list.filter((v) => v !== x) : [...list, x])

  const create = () => {
    if (!name.trim()) return
    const id = Date.now()
    setCircles([...circles, { id, name: name.trim(), members: [] }])
    setOpen(id)
    setName('')
  }

  return (
    <div className={s.wrap}>
      <h3 className={s.title}>Social Circles</h3>
      <div className={s.seg}>
        {[['story', 'Share a Story'], ['manage', 'My circles']].map(([id, text]) => (
          <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>{text}</button>
        ))}
      </div>

      {view === 'story' ? (
        <>
          <figure className={s.story}>
            <Art scene="hills" className={s.storyArt} />
            <figcaption>To: {label}</figcaption>
          </figure>
          <p className={s.label}>Pick one or more circles</p>
          <div className={s.chips}>
            {circles.map((c, i) => (
              <button key={c.id} type="button" aria-pressed={chosen.includes(c.id)}
                onClick={() => { setChosen(flip(chosen, c.id)); setSent('') }}>
                <span className={s.dot} style={colour(i)} />{c.name}
              </button>
            ))}
          </div>
          {reach.length > 0 && (
            <>
              <p className={s.label}>{viewers.length} can see it · tap a name to leave them out this time</p>
              <div className={s.chips}>
                {reach.map((p) => (
                  <button key={p} type="button" aria-pressed={!skipped.includes(p)}
                    onClick={() => { setSkipped(flip(skipped, p)); setSent('') }}>{p}</button>
                ))}
              </div>
            </>
          )}
          <button type="button" className={s.primary} disabled={!viewers.length}
            onClick={() => setSent(`Story shared with ${viewers.length} people (simulated).`)}>
            Share Story
          </button>
          <p role="status" className={s.note}>{sent}</p>
        </>
      ) : (
        <>
          {circles.map((c, i) => (
            <div key={c.id} className={s.block}>
              <button type="button" className={s.row} aria-expanded={open === c.id}
                onClick={() => setOpen(open === c.id ? null : c.id)}>
                <span className={s.ring} style={colour(i)} />
                <strong>{c.name}</strong>
                <small>{c.members.length} {c.members.length === 1 ? 'person' : 'people'} {open === c.id ? '−' : '+'}</small>
              </button>
              {open === c.id && (
                <>
                  <div className={s.chips}>
                    {people.map((p) => (
                      <button key={p} type="button" aria-pressed={c.members.includes(p)}
                        onClick={() => setCircles(circles.map((x) => (x.id === c.id ? { ...x, members: flip(x.members, p) } : x)))}>
                        {p}
                      </button>
                    ))}
                  </div>
                  <button type="button" className={s.link}
                    onClick={() => { setCircles(circles.filter((x) => x.id !== c.id)); setChosen(chosen.filter((x) => x !== c.id)) }}>
                    Delete circle
                  </button>
                </>
              )}
            </div>
          ))}
          <div className={s.create}>
            <input value={name} maxLength={20} placeholder="New circle name" aria-label="New circle name"
              onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && create()} />
            <button type="button" className={s.primary} onClick={create}>Create</button>
          </div>
          <p className={s.note}>Only you can see your circles.</p>
        </>
      )}
    </div>
  )
}
