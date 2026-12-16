import Logo from '../../components/Logo/Logo.jsx'
import styles from './Identity.module.css'

// When the painted logo is ready, put it in public/logo/ and set e.g. '/logo/mark.png'
const artwork = null

const primary = [
  ['Ink', '#360568'],
  ['Violet', '#5B2A86'],
  ['Rose', '#D14081'],
  ['Coral', '#EF798A'],
  ['Cream', '#F9F5E3'],
]

const others = [
  ['Palette 3: supporting accents', ['#32004F', '#7323A8', '#E50085', '#FF5E5B', '#FFAC93']],
  ['Palette 1: alternative', ['#FF5733', '#D5465C', '#AB3585', '#8023AD', '#5A2790']],
  ['Palette 4: alternative', ['#36151E', '#4F3857', '#FFC15E', '#F55F14', '#A162A7']],
]

const elements = [
  ['Painted shapes', 'Loose forms that give words and ideas somewhere to sit.'],
  ['Colour blocks', 'Big, confident fields that set the mood before you read.'],
  ['Hand-drawn marks', 'Uneven lines that show a person was here.'],
  ['Camera motifs', 'The rounded square, lens and dot, reused as frames and accents.'],
]

export default function Identity() {
  return (
    <section id="identity" className={styles.identity} aria-labelledby="identity-title">
      <div className={`grid ${styles.block}`}>
        <h2 id="identity-title" className={styles.title}>Painted, not polished.</h2>
        <figure className={styles.mark}>
          {artwork ? (
            <img src={artwork} alt="Redesigned camera mark" />
          ) : (
            <div role="img" aria-label="Placeholder for the redesigned camera mark"><Logo /></div>
          )}
          <figcaption>Code-drawn placeholder. Painted artwork to follow.</figcaption>
        </figure>
        <div className={styles.thinking}>
          <p>We kept what you already recognise and loosened how it’s made.</p>
          <dl>
            <dt>Rounded square</dt>
            <dd>The familiar camera body, so it still reads as Instagram.</dd>
            <dt>Lens</dt>
            <dd>A way of looking, now drawn by hand.</dd>
            <dt>Small dot</dt>
            <dd>The detail that completes it, turned into a spot of paint.</dd>
          </dl>
        </div>
      </div>

      <div className={`grid ${styles.block}`}>
        <h3 className={styles.heading}>Colour with a pulse</h3>
        <p className={styles.full}><strong>Palette 2</strong> is our primary identity.</p>
        <ul className={styles.primary}>
          {primary.map(([name, hex]) => (
            <li key={hex}>
              <span className={styles.chip} style={{ background: hex }} />
              <strong>{name}</strong>
              <code>{hex}</code>
            </li>
          ))}
        </ul>
        {others.map(([name, colours]) => (
          <div key={name} className={styles.palette}>
            <h4>{name}</h4>
            <ul>
              {colours.map((hex) => (
                <li key={hex}>
                  <span style={{ background: hex }} />
                  <code>{hex}</code>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div data-surface="ink" className={`grid ${styles.block}`}>
        <h3 className={styles.heading}>Three voices</h3>
        <div className={styles.display}>
          <p aria-hidden="true">Aa</p>
          <h4>Bricolage Grotesque</h4>
          <span>Expressive headings. “Make it yours.”</span>
        </div>
        <div className={styles.body}>
          <p aria-hidden="true">Aa</p>
          <h4>DM Sans</h4>
          <span>Interface and body text. ABCDEFGHIJKLM abcdefghijklm 0123456789</span>
        </div>
        <div className={styles.serif}>
          <p aria-hidden="true">a place to be</p>
          <h4>Instrument Serif</h4>
          <span>Occasional editorial emphasis.</span>
        </div>
      </div>

      <div className={`grid ${styles.block}`}>
        <h3 className={styles.heading}>Marks of a person</h3>
        <div className={styles.collage} aria-hidden="true">
          <span className={styles.field} />
          <span className={styles.blob} />
          <span className={styles.frame} />
          <span className={styles.dot} />
          <svg className={styles.scribble} viewBox="0 0 300 80">
            <path d="M6 52C50 18 82 70 124 42s70-28 92-4 52 14 78-18" />
          </svg>
          <span className={styles.word}>hey you</span>
        </div>
        <dl className={styles.elements}>
          {elements.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}