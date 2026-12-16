import styles from './Audit.module.css'

const observations = [
  {
    title: 'Always on show',
    name: 'The pressure to perform',
    text: 'Sharing can feel increasingly curated, shaped by how others might see it more than by what you want to say.',
    implication: 'Make room to express yourself without every post feeling like a performance.',
  },
  {
    title: 'Scroll, repeat',
    name: 'The passive scroll',
    text: 'One more post, then another. The experience can encourage endless consumption over meaningful participation.',
    implication: 'Give people more ways to take part, and more say in what they see.',
  },
  {
    title: 'Scattered pieces',
    name: 'The fragmented experience',
    text: 'Friends, learning, professional opportunities and discovery aren’t brought together in a particularly cohesive way.',
    implication: 'Connect these parts of life within one account, while giving each a clear context.',
  },
]

export default function Audit() {
  return (
    <section id="audit" data-surface="ink" className={`grid ${styles.audit}`} aria-labelledby="audit-title">
      <h2 id="audit-title" className={styles.heading}>When did sharing start to feel like performing?</h2>
      <p className={styles.intro}>
        Instagram has gradually become a place where people can feel pressure to
        perform, curate and keep up, instead of simply connecting and expressing
        themselves.
      </p>

      <div className={styles.list}>
        {observations.map((item, i) => (
          <article key={item.name} className={styles.row}>
            <span className={styles.number} aria-hidden="true">
              <span>{i + 1}</span>
            </span>
            <div className={styles.body}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.name}>{item.name}</p>
              <p>{item.text}</p>
              <p className={styles.implication}>
                <strong>For the redesign:</strong> {item.implication}
              </p>
            </div>
          </article>
        ))}
      </div>

      <p className={styles.note}>These are our design observations, not research findings.</p>
    </section>
  )
}