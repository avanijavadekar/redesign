import Logo from '../Logo/Logo.jsx'
import styles from './Nav.module.css'

const links = [
  ['audit', 'Audit'],
  ['strategy', 'Strategy'],
  ['identity', 'Identity'],
  ['demo', 'Demo'],
  ['applications', 'Applications'],
]

export default function Nav() {
  return (
    <header className={styles.header}>
      <a href="#top" className={styles.home} aria-label="Back to top">
        <Logo />
      </a>
      <nav aria-label="Sections">
        <ul className={styles.list}>
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={styles.link}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}