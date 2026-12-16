import Logo from '../../components/Logo/Logo.jsx'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="top" className={`grid ${styles.hero}`}>
      <h1 className={styles.title}>More than just a feed.</h1>
      <div className={styles.intro}>
        <p className={styles.lede}>
          A concept redesign of Instagram that feels more personal, expressive
          and useful, and stays social and creative.
        </p>
        <a href="#audit" className={styles.cta}>See why it needs to change</a>
      </div>
      <Logo animate className={styles.mark} />
    </section>
  )
}