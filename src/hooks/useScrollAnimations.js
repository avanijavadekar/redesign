import { gsap, ScrollTrigger, SplitText, useGSAP } from '../lib/gsap.js'

// Reveals are tied to scroll position (scrub), so they move at your speed,
// reverse when you scroll up and can't get stuck. Only the hero entrance is timed.
// clamp() lets elements near the top or bottom of the page still finish.
const range = (trigger, from = 95, to = 68) => ({
  trigger, start: `clamp(top ${from}%)`, end: `clamp(top ${to}%)`, scrub: true,
})

export default function useScrollAnimations() {
  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const all = (q) => gsap.utils.toArray(q)
      const split = (el) => SplitText.create(el, { type: 'words', mask: 'words', wordsClass: 'w' }).words
      // step makes neighbours arrive one after another
      const reveal = (q, from, to = {}, step = 0) =>
        all(q).forEach((el, i) => {
          const shift = (i % 5) * step
          gsap.fromTo(el, typeof from === 'function' ? from(i) : from,
            { x: 0, y: 0, scale: 1, opacity: 1, ...to, ease: 'power1.out', scrollTrigger: range(el, 95 - shift, 68 - shift) })
        })
      const words = (q) =>
        all(q).forEach((el) =>
          gsap.from(split(el), { yPercent: 115, stagger: 0.12, ease: 'power2.out', scrollTrigger: range(el, 94, 62) }))
      const wipe = (q, sides) =>
        all(q).forEach((el, i) =>
          gsap.fromTo(el, { clipPath: sides[i % sides.length] },
            { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: range(el, 95, 50) }))
      const draw = (q, trigger) => {
        all(q).forEach((el) => el.setAttribute('pathLength', '1'))
        gsap.fromTo(q, { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, stagger: 0.2, ease: 'none', scrollTrigger: range(trigger, 85, 35) })
      }

      // Hero: words rise from a mask, the mark swings in, then drifts
      gsap.timeline({ defaults: { duration: 1, ease: 'power4.out' } })
        .from(split(document.querySelector('#top h1')), { yPercent: 115, stagger: 0.09 })
        .from('#top > svg', { scale: 0.6, rotation: -35, opacity: 0, duration: 1.4, ease: 'back.out(1.4)' }, 0.15)
        .from('#top p, #top a', { y: 20, opacity: 0, stagger: 0.1 }, 0.55)
        .to('#top > svg', { y: -12, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('#top > svg', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '#top', start: 'clamp(top top)', end: 'bottom top', scrub: true } })

      // The mark leans towards a mouse pointer
      const hero = document.querySelector('#top')
      const leanX = gsap.quickTo('#top > svg', 'x', { duration: 0.6, ease: 'power3.out' })
      const lean = (e) => e.pointerType === 'mouse' && leanX((e.clientX / window.innerWidth - 0.5) * 36)
      hero.addEventListener('pointermove', lean)

      // Audit: the dark page opens up, numbers turn into place, text is uncovered
      gsap.fromTo('#audit', { clipPath: 'inset(0% 5% 0% 5% round 3rem)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0rem)', ease: 'none', scrollTrigger: range('#audit', 100, 30) })
      words('#audit-title')
      reveal('#audit article > span', { scale: 0.3, rotation: -60, opacity: 0 }, { rotation: 0 })
      wipe('#audit article > div', ['inset(0% 100% 0% 0%)'])

      // Strategy: words surface, ideas drift together
      words('#strategy-title, #strategy h3')
      gsap.from(split(document.querySelector('#strategy-title + p')), { opacity: 0.15, stagger: 0.1, ease: 'none', scrollTrigger: range('#strategy-title + p', 95, 68) })
      reveal('#strategy ul:not([class*="_pairs"]) li', (i) => ({ x: i % 2 ? 80 : -80, opacity: 0 }))
      reveal('#strategy article', (i) => ({ y: 70, rotation: i % 2 ? 7 : -7, opacity: 0 }), { rotation: 0 }, 5)
      reveal('#strategy dt', { scale: 0.4, opacity: 0 })
      reveal('#strategy [class*="_from"]', { x: -70, opacity: 0 })
      reveal('#strategy [class*="_to_"]', { x: 70, opacity: 0 })

      // Identity: you paint the mark by scrolling; swatches bloom
      words('#identity-title, #identity h3')
      draw('#identity figure rect, #identity figure circle[pathLength]', '#identity figure')
      reveal('#identity figure circle:last-child', { scale: 0, transformOrigin: 'center' })
      all('#identity [class*="_chip"], #identity [class*="_palette"] li').forEach((el, i) =>
        gsap.fromTo(el, { clipPath: 'circle(0% at 50% 50%)' },
          { clipPath: 'circle(100% at 50% 50%)', scrollTrigger: range(el, 95 - (i % 5) * 5, 65 - (i % 5) * 5) }))
      wipe('#identity p[aria-hidden]', ['inset(100% 0% 0% 0%)'])
      reveal('#identity [class*="_collage"] > span', { scale: 0 }, {}, 6)
      draw('#identity [class*="_scribble"] path', '#identity [class*="_collage"]')

      // Demo (the phone itself is left to Motion)
      words('#demo h2')
      reveal('#demo ol li', { x: -40, opacity: 0 })

      // Applications: layered wipes, each piece from a different side
      words('#applications h2')
      wipe('#applications [class*="_art_"]', ['inset(0% 0% 100% 0%)', 'inset(0% 100% 0% 0%)', 'inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 100%)'])
      reveal('#applications [class*="_art_"] > *', { scale: 1.18 })
      reveal('#applications [class*="_book"], #applications [class*="_tote"]', (i) => ({ y: 90, rotation: i ? 9 : -14 }), { rotation: 0 })

      words('footer [class*="_line"]')

      return () => hero.removeEventListener('pointermove', lean)
    })

    // Re-measure after fonts load or the page height changes
    const later = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause()
    const observer = new ResizeObserver(() => later.restart(true))
    observer.observe(document.body)
    document.fonts.ready.then(() => later.restart(true))
    return () => observer.disconnect()
  })
}
