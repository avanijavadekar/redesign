import Art from '../components/Art.jsx'
import useKept from './useKept.js'
import s from './Play.module.css'

const topics = ['Art', 'Food', 'Study', 'Travel', 'Tech']
const posts = [
  { id: 1, topic: 'Art', title: 'Painting planets', scene: 'orbit', followed: true },
  { id: 2, topic: 'Food', title: 'One-pan noodles', scene: 'cup', followed: false },
  { id: 3, topic: 'Study', title: 'Cell division recap', scene: 'stack', followed: true },
  { id: 4, topic: 'Travel', title: 'Hills at sunrise', scene: 'hills', followed: false },
  { id: 5, topic: 'Tech', title: 'Desk setup basics', scene: 'laptop', followed: false },
  { id: 6, topic: 'Art', title: 'Paper flowers', scene: 'bloom', followed: false },
  { id: 7, topic: 'Travel', title: 'A weekend by the sea', scene: 'wave', followed: true },
  { id: 8, topic: 'Food', title: 'Mango season', scene: 'sun', followed: true },
]
const start = { levels: {}, mix: 50, why: true, suggested: true }
const levelNames = ['Less', 'Same', 'More']

export default function FeedScreen() {
  const [prefs, setPrefs] = useKept('feed', start)
  const level = (t) => prefs.levels[t] ?? 1
  const score = (p) => level(p.topic) * 100 + (p.followed ? 100 - prefs.mix : prefs.mix)
  const feed = posts.filter((p) => prefs.suggested || p.followed).sort((a, b) => score(b) - score(a)).slice(0, 3)
  const why = (p) =>
    level(p.topic) === 2 ? `You asked for more ${p.topic}`
      : level(p.topic) === 0 ? `Less ${p.topic}, but little else to show`
        : p.followed ? 'From someone you follow' : 'Suggested for discovery'

  return (
    <div className={s.page}>
      <div className={s.between}>
        <h3>Feed Control</h3>
        <button type="button" className={s.link} onClick={() => setPrefs(start)}>Reset</button>
      </div>

      <div className={s.preview} aria-live="polite">
        <h4>Your feed preview</h4>
        {feed.map((p) => (
          <div key={p.id} className={s.post}>
            <Art scene={p.scene} />
            <span><strong>{p.title}</strong><small>{prefs.why ? why(p) : p.topic}</small></span>
          </div>
        ))}
      </div>

      <h4>Topics</h4>
      {topics.map((t) => (
        <div key={t} className={s.between}>
          <strong>{t}</strong>
          <div className={s.chips}>
            {levelNames.map((name, i) => (
              <button key={name} type="button" aria-pressed={level(t) === i} aria-label={`${name} ${t}`}
                onClick={() => setPrefs({ ...prefs, levels: { ...prefs.levels, [t]: i } })}>{name}</button>
            ))}
          </div>
        </div>
      ))}

      <h4>Recommendations</h4>
      <label className={s.range}>
        <span>Familiar</span><span>New discoveries</span>
        <input type="range" min="0" max="100" step="10" value={prefs.mix}
          onChange={(e) => setPrefs({ ...prefs, mix: Number(e.target.value) })} />
      </label>
      {[['suggested', 'Show suggested posts'], ['why', 'Explain why I see each post']].map(([key, text]) => (
        <label key={key} className={s.between}>
          {text}
          <input type="checkbox" checked={prefs[key]} onChange={() => setPrefs({ ...prefs, [key]: !prefs[key] })} />
        </label>
      ))}
    </div>
  )
}
