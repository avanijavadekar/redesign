import Logo from '../../components/Logo/Logo.jsx'
import s from './Closing.module.css'

export default function Closing() {
  return (
    <footer data-surface="ink" className={`grid ${s.closing}`}>
      <Logo className={s.mark} />
      <p className={s.line}>More than a feed.</p>
      <p className={s.note}>An unofficial Instagram redesign concept. Not affiliated with or endorsed by Meta.</p>
      <a href="#top" className={s.top}>Back to top ↑</a>
    </footer>
  )
}
