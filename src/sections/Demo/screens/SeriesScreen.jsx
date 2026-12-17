import { useState } from 'react'
import Art from '../components/Art.jsx'
import useKept from './useKept.js'
import s from './Reels.module.css'

const series = [
  { id: 'pots', name: 'Pottery from zero', by: 'maya.makes', scene: 'cup',
    episodes: ['Meet the clay', 'Centring without crying', 'Pulling the walls', 'Trim and glaze'] },
  { id: 'sky', name: 'Drawing the planets', by: 'kabir', scene: 'orbit',
    episodes: ['Circles are hard', 'Adding the rings', 'Colour and shadow'] },
  { id: 'city', name: 'City on a budget', by: 'dev.walks', scene: 'sun',
    episodes: ['Sunrise spots', 'Lunch under ₹100', 'Free evenings'] },
]

export default function SeriesScreen() {
  const [watched, setWatched] = useKept('watched', { pots: [0], sky: [], city: [] })
  const [following, setFollowing] = useKept('following', ['pots'])
  const [openId, setOpenId] = useState(null)
  const [ep, setEp] = useState(null)
  const show = series.find((x) => x.id === openId)

  const next = (x) => x.episodes.findIndex((_, i) => !watched[x.id].includes(i))
  const play = (id, i) => { setOpenId(id); setEp(i) }
  const follow = (id) => setFollowing(following.includes(id) ? following.filter((x) => x !== id) : [...following, id])
  const finish = () => {
    if (!watched[show.id].includes(ep)) setWatched({ ...watched, [show.id]: [...watched[show.id], ep] })
    setEp(ep + 1 < show.episodes.length ? ep + 1 : null)
  }

  if (show && ep !== null) {
    return (
      <div className={s.page}>
        <button type="button" className={s.link} onClick={() => setEp(null)}>← All episodes</button>
        <Art scene={show.scene} className={s.player} />
        <p className={s.kind}>Episode {ep + 1} of {show.episodes.length}{watched[show.id].includes(ep) && ' · Watched'}</p>
        <h3>{show.episodes[ep]}</h3>
        <button type="button" className={s.primary} onClick={finish}>
          {ep + 1 < show.episodes.length ? 'Finish and play next' : 'Finish series'}
        </button>
      </div>
    )
  }

  if (show) {
    const on = following.includes(show.id)
    return (
      <div className={s.page}>
        <button type="button" className={s.link} onClick={() => setOpenId(null)}>← All series</button>
        <h3>{show.name}</h3>
        <p className={s.kind}>by {show.by} · {watched[show.id].length} of {show.episodes.length} watched</p>
        <button type="button" className={s.primary} aria-pressed={on} onClick={() => follow(show.id)}>
          {on ? 'Following series ✓' : 'Follow series'}
        </button>
        <ol className={s.list}>
          {show.episodes.map((title, i) => {
            const seen = watched[show.id].includes(i)
            return (
              <li key={title}>
                <button type="button" onClick={() => setEp(i)}>
                  <b>{i + 1}</b><span>{title}</span>
                  <small className={seen ? undefined : s.fresh}>{seen ? '✓ Watched' : 'Unwatched'}</small>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    )
  }

  const groups = [
    ['Continue watching', series.filter((x) => following.includes(x.id))],
    ['Discover series', series.filter((x) => !following.includes(x.id))],
  ]
  return (
    <div className={s.page}>
      <h3>Series</h3>
      {groups.map(([heading, list]) => list.length > 0 && (
        <section key={heading}>
          <h4>{heading}</h4>
          {list.map((x) => (
            <div key={x.id} className={s.item}>
              <button type="button" className={s.cover} onClick={() => setOpenId(x.id)}>
                <Art scene={x.scene} />
                <span><strong>{x.name}</strong><small>{x.by} · {x.episodes.length} episodes</small></span>
              </button>
              {following.includes(x.id) && (
                <button type="button" className={s.link} onClick={() => play(x.id, Math.max(next(x), 0))}>
                  {next(x) < 0 ? '↻ Watch again' : `▶ Play episode ${next(x) + 1}`}
                </button>
              )}
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}
