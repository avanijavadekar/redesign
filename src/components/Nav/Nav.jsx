import { useEffect, useState } from 'react'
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
  const [active, setActive] = useState('')

  // The section crossing the middle of the screen is the active one
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id)
      }),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('main > section').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // On narrow screens, keep the active link visible without moving the page
  useEffect(() => {
    const link = document.querySelector(`header a[href="#${active}"]`)
    const nav = link?.closest('nav')
    if (nav) nav.scrollLeft += link.getBoundingClientRect().left - nav.getBoundingClientRect().left - 24
  }, [active])

  return (
    <header className={styles.header}>
      <a href="#top" className={styles.home} aria-label="Back to top">
        <Logo />
      </a>
      <nav aria-label="Sections">
        <ul className={styles.list}>
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={styles.link} aria-current={active === id ? 'location' : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}