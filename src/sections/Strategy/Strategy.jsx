import styles from './Strategy.module.css'

const beliefs = [
  'Expression over performance.',
  'Connection over comparison.',
  'Discovery beyond the algorithm.',
  'Growth alongside entertainment.',
  'Personalisation without pressure.',
]

const audiences = [
  ['The Social Explorer', 'Uses Instagram to connect with friends, share interests and discover entertainment.'],
  ['The Curious Learner', 'Wants to learn new things, explore interests and find useful content.'],
  ['The Emerging Professional', 'Wants to build skills, find opportunities and develop a professional presence without leaving their social space.'],
]

const traits = [
  ['Expressive', 'Leaves room for personality, not only polished posts.'],
  ['Approachable', 'Feels easy to join in, whoever you are.'],
  ['Curious', 'Invites you to follow an interest and see where it leads.'],
  ['Empowering', 'Puts choices and chances to grow in your hands.'],
  ['Playful', 'Keeps the joy in being social.'],
]

const shifts = [
  ['Passive scrolling', 'Active participation'],
  ['Performance-driven sharing', 'More authentic expression'],
  ['Fragmented experiences', 'Connected experiences'],
  ['One-size-fits-all discovery', 'More meaningful personalisation'],
]

export default function Strategy() {
  return (
    <section id="strategy" className={styles.strategy} aria-labelledby="strategy-title">
      <div className={`grid ${styles.block}`}>
        <h2 id="strategy-title" className={styles.position}>More than a feed.</h2>
        <p className={styles.statement}>
          Instagram should evolve from a platform mainly for consuming and sharing
          content into a fuller social space where people can connect, express
          themselves, discover interests, learn and grow.
        </p>
      </div>

      <div className={`grid ${styles.block}`}>
        <h3 className={styles.subheading}>Social media should feel less performative and more personal.</h3>
        <ul className={styles.beliefs}>
          {beliefs.map((belief) => <li key={belief}>{belief}</li>)}
        </ul>
      </div>

      <div className={`grid ${styles.block}`}>
        <h3 className={styles.subheading}>Who it’s for</h3>
        <p className={styles.aside}>These overlap. One person can be all three in a single day.</p>
        <div className={styles.audiences}>
          {audiences.map(([name, text]) => (
            <article key={name} className={styles.audience}>
              <h4>{name}</h4>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>

      <div className={`grid ${styles.block}`}>
        <h3 className={styles.subheading}>How it behaves</h3>
        <dl className={styles.traits}>
          {traits.map(([name, text]) => (
            <div key={name} className={styles.trait}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div data-surface="ink" className={`grid ${styles.shift}`}>
        <h3 className={styles.subheading}>The shift we’re designing for</h3>
        <div className={styles.columns} aria-hidden="true">
          <span>From</span>
          <span>To</span>
        </div>
        <ul className={styles.pairs}>
          {shifts.map(([from, to]) => (
            <li key={from}>
              <span className={styles.from}><span className={styles.hidden}>From </span>{from}</span>
              <span className={styles.to}><span className={styles.hidden}> to </span>{to}</span>
            </li>
          ))}
        </ul>
        <p className={styles.note}>
          This describes our design direction. It doesn’t mean every current
          Instagram experience behaves the “from” way.
        </p>
      </div>
    </section>
  )
}