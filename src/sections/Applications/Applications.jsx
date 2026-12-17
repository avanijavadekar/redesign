import { useState } from 'react'
import Logo from '../../components/Logo/Logo.jsx'
import Art from '../Demo/components/Art.jsx'
import s from './Applications.module.css'

const circles = ['Everyone', 'College', 'Family', 'Close Friends']

function Piece({ className, title, note, children }) {
  return (
    <figure className={`${s.piece} ${className}`}>
      <div className={s.art}>{children}</div>
      <figcaption><strong>{title}</strong> {note}</figcaption>
    </figure>
  )
}

export default function Applications() {
  const [circle, setCircle] = useState(3)

  return (
    <section id="applications" className={`grid ${s.section}`} aria-labelledby="applications-title">
      {/* Rough edge used by the painted shapes */}
      <svg width="0" height="0" aria-hidden="true" className={s.defs}>
        <filter id="paint">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="10" />
        </filter>
      </svg>

      <header className={s.header}>
        <h2 id="applications-title">Out in the <em>world.</em></h2>
        <p>How “More than a feed.” looks on a home screen, a street wall and a desk.</p>
      </header>

      <Piece className={s.icon} title="App icon" note="The painted camera, legible from billboard to home screen.">
        <div className={s.iconStage}>
          <span className={s.appIcon}><Logo /></span>
          <span className={s.sizes}>
            {['var(--c-cream)', 'var(--c-peach)', 'var(--c-night)'].map((bg) => (
              <span key={bg} style={{ background: bg }}><Logo /></span>
            ))}
          </span>
        </div>
      </Piece>

      <Piece className={s.profile} title="Profile" note="Beyond the Grid puts the person ahead of the posts.">
        <div className={s.spread}>
          <div className={s.who}>
            <Art scene="orbit" className={s.avatar} />
            <strong>Aarav Mehta</strong>
            <span>@aarav.draws</span>
          </div>
          <div className={s.into}><em>Currently Into</em><b>Film cameras<br />Lo-fi<br />Pottery</b></div>
          <div className={s.world}><em>My World</em>Terrace gardens and too many sketchbooks.</div>
          <div className={s.posts}>{['hills', 'cup', 'bloom'].map((x) => <Art key={x} scene={x} />)}</div>
        </div>
      </Piece>

      <Piece className={s.social} title="Social campaign" note="Street posters that praise the unpolished moment.">
        <div className={`${s.poster} ${s.blurry}`}>
          <span className={s.shapeA} /><span className={s.shapeB} />
          <p className={s.shout}>Post the <em>blurry</em> one.</p>
          <p className={s.sign}>More than a feed.</p>
        </div>
      </Piece>

      <Piece className={s.grow} title="Grow Mode campaign" note="Progress shown as small, human steps.">
        <div className={`${s.poster} ${s.growPoster}`}>
          <p className={s.shout}>Start <em>before</em> you’re ready.</p>
          <ol className={s.steps}><li>Learn it</li><li>Try it</li><li>Share it</li></ol>
          <p className={s.sign}>Grow Mode</p>
        </div>
      </Piece>

      <Piece className={s.circles} title="Social Circles campaign" note="Pick an audience to see the billboard respond.">
        <div className={`${s.poster} ${s.billboard}`}>
          <div>
            <p className={s.shout}>Not every story is for <em>everyone.</em></p>
            <div className={s.choices}>
              {circles.map((name, i) => (
                <button key={name} type="button" aria-pressed={circle === i} onClick={() => setCircle(i)}>{name}</button>
              ))}
            </div>
          </div>
          <div className={s.rings} aria-live="polite">
            {circles.map((name, i) => (
              <span key={name} className={i === circle ? s.on : undefined} style={{ width: `${100 - i * 22}%` }} />
            ))}
            <b>{circles[circle]}</b>
          </div>
        </div>
      </Piece>

      <Piece className={s.merch} title="Physical touchpoints" note="Stickers, a notebook and a tote for campus events.">
        <div className={s.desk}>
          <div className={s.book}><b>Things I’m into</b><Logo /></div>
          <div className={s.tote}><p>More<br />than a<br /><em>feed.</em></p></div>
          <ul className={s.stickers}>
            <li>blurry is fine</li><li>currently into…</li><li>locked in</li><li>my circle</li>
          </ul>
        </div>
      </Piece>

      <p className={s.legal}>Concept mockups for an unofficial redesign. Not affiliated with Meta.</p>
    </section>
  )
}
