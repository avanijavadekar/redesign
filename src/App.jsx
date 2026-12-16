import useSmoothScroll from './hooks/useSmoothScroll.js'
import StyleGuide from './dev/StyleGuide.jsx'

export default function App() {
  useSmoothScroll()
  // Temporary preview. Website sections replace this from Stage 3.
  return <StyleGuide />
}
