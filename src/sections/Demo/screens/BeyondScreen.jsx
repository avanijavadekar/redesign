import { useState } from 'react'
import Art from '../components/Art.jsx'
import useKept from './useKept.js'
import s from './Personal.module.css'

const start = [
  { id: 'into', name: 'Currently Into', on: true, text: 'Film cameras, Lo-fi, Pottery' },
  { id: 'world', name: 'My World', on: true, text: 'Terrace gardens, rainy bus rides and too many sketchbooks.' },
  { id: 'recent', name: 'Recently', on: true, text: 'Finished a zine, Learnt to make ramen' },
  { id: 'about', name: 'A Little About Me', on: true, text: 'Designer by day. Bad at planets, still drawing them.' },
]
const items = (text) => text.split(',').map((x) => x.trim()).filter(Boolean)

export default function BeyondScreen() {
  const [sections, setSections] = useKept('beyond', start)
  const [editing, setEditing] = useState(false)
  const change = (id, patch) => setSections(sections.map((x) => (x.id === id ? { ...x, ...patch } : x)))
  const shown = sections.filter((x) => x.on && x.text.trim())

  return (
    <div className={s.wrap}>
      <header className={s.head}>
        <Art scene="orbit" className={s.avatar} />
        <div>
          <h3 className={s.title}>Aarav Mehta</h3>
          <p className={s.note}>@aarav.draws</p>
        </div>
        <button type="button" className={s.link} onClick={() => setEditing(!editing)}>{editing ? 'Done' : 'Edit'}</button>
      </header>

      {editing ? (
        sections.map((x) => (
          <div key={x.id} className={s.block}>
            <label className={s.switch}>
              <strong>{x.name}</strong>
              <span><input type="checkbox" checked={x.on} onChange={() => change(x.id, { on: !x.on })} /> Show</span>
            </label>
            <textarea rows={2} maxLength={90} value={x.text} aria-label={x.name}
              onChange={(e) => change(x.id, { text: e.target.value })} />
          </div>
        ))
      ) : (
        <>
          {shown.map((x) => (
            <section key={x.id} className={s[x.id]}>
              <h4>{x.name}</h4>
              {x.id === 'into' || x.id === 'recent' ? (
                <ul>{items(x.text).map((t, i) => <li key={i}>{t}</li>)}</ul>
              ) : (
                <p>{x.text}</p>
              )}
            </section>
          ))}
          {!shown.length && <p className={s.note}>All sections are hidden. Your posts stay as usual.</p>}
          <div className={s.posts}>
            {['hills', 'cup', 'bloom'].map((scene) => <Art key={scene} scene={scene} />)}
          </div>
        </>
      )}
    </div>
  )
}
