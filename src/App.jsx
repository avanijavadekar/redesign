import useSmoothScroll from './hooks/useSmoothScroll.js'
import Nav from './components/Nav/Nav.jsx'
import Hero from './sections/Hero/Hero.jsx'
import Audit from './sections/Audit/Audit.jsx'
import Strategy from './sections/Strategy/Strategy.jsx'
import Identity from './sections/Identity/Identity.jsx'
import Demo from './sections/Demo/Demo.jsx'

// Placeholders so the navigation works until each section is built
const upcoming = ['applications']

export default function App() {
  useSmoothScroll()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Audit />
        <Strategy />
        <Identity />
        <Demo />
        {upcoming.map((id) => (
          <section key={id} id={id} className="grid" style={{ minHeight: '80vh', paddingBlock: 'var(--space-6)' }}>
            <h2 style={{ gridColumn: '1 / -1', fontSize: 'var(--text-xl)', textTransform: 'capitalize' }}>{id}</h2>
          </section>
        ))}
      </main>
    </>
  )
}