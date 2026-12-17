import useScrollAnimations from './hooks/useScrollAnimations.js'
import Closing from './sections/Closing/Closing.jsx'
import useSmoothScroll from './hooks/useSmoothScroll.js'
import Nav from './components/Nav/Nav.jsx'
import Hero from './sections/Hero/Hero.jsx'
import Audit from './sections/Audit/Audit.jsx'
import Strategy from './sections/Strategy/Strategy.jsx'
import Identity from './sections/Identity/Identity.jsx'
import Demo from './sections/Demo/Demo.jsx'
import Applications from './sections/Applications/Applications.jsx'

export default function App() {
  useSmoothScroll()
  useScrollAnimations()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Audit />
        <Strategy />
        <Identity />
        <Demo />
        <Applications />
      </main>
      <Closing />
    </>
  )
}