import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js'

// All scroll animation lives here. GSAP never touches elements that Motion animates.
// With reduced motion on, none of it runs and everything is simply visible.
export default function useScrollAnimations() {
  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const all = (q) => gsap.utils.toArray(q)
      const once = (trigger) => ({ trigger, start: 'top 85%', once: true })
      const reveal = (q, from) =>
        all(q).forEach((el, i) =>
          gsap.from(el, {
            duration: 0.9, ease: 'power3.out', ...(typeof from === 'function' ? from(i) : from),
            scrollTrigger: once(el), clearProps: 'transform,opacity,clipPath',
          }))
      const draw = (q, trigger) => {
        all(q).forEach((el) => el.setAttribute('pathLength', '1'))
        gsap.fromTo(q,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.4, stagger: 0.25, ease: 'power2.inOut', scrollTrigger: once(trigger), clearProps: 'strokeDasharray,strokeDashoffset' })
      }

      // Hero: entrance, then the mark floats
      gsap.timeline({ defaults: { ease: 'power4.out', duration: 1 } })
        .from('#top h1', { y: 70, clipPath: 'inset(0 0 100% 0)', clearProps: 'transform,clipPath' })
        .from('#top p, #top a', { y: 24, opacity: 0, stagger: 0.12, clearProps: 'transform,opacity' }, '-=0.55')
        .from('#top > svg', { scale: 0.7, opacity: 0, ease: 'back.out(1.6)' }, '-=0.9')
        .to('#top > svg', { y: -14, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      // Hero hands over to the audit, which widens into place
      gsap.fromTo('#audit',
        { clipPath: 'inset(0% 4% 0% 4% round 3rem)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0rem)', ease: 'none', scrollTrigger: { trigger: '#audit', start: 'top bottom', end: 'top 25%', scrub: true } })

      reveal('#audit article > span', { scale: 0.4, rotation: -30, ease: 'back.out(1.8)' })
      reveal('#audit article > div', (i) => ({ x: i % 2 ? -50 : 50, opacity: 0 }))

      reveal('#strategy-title', { clipPath: 'inset(0 100% 0 0)', duration: 1.2 })
      reveal('#strategy h3', { y: 40, opacity: 0 })
      reveal('#strategy ul:not([class*="_pairs"]) li', (i) => ({ x: i % 2 ? 60 : -60, opacity: 0 }))
      reveal('#strategy article', (i) => ({ y: 60, rotation: i % 2 ? 4 : -4, opacity: 0 }))
      reveal('#strategy dt', { scale: 0.6, opacity: 0, ease: 'back.out(2)' })
      reveal('#strategy [class*="_from"]', { x: -40, opacity: 0 })
      reveal('#strategy [class*="_to_"]', { x: 40, opacity: 0, delay: 0.2 })

      // Identity: the mark paints itself, then the system unfolds
      draw('#identity figure rect, #identity figure circle[pathLength]', '#identity figure')
      reveal('#identity figure circle:last-child', { scale: 0, transformOrigin: 'center', delay: 1.2, ease: 'back.out(3)' })
      reveal('#identity [class*="_chip"], #identity [class*="_palette"] li', (i) => ({ scale: 0, rotation: -20, delay: (i % 5) * 0.08, ease: 'back.out(1.6)' }))
      reveal('#identity p[aria-hidden]', { y: 50, clipPath: 'inset(0 0 100% 0)' })
      reveal('#identity [class*="_collage"] > span', (i) => ({ scale: 0, delay: i * 0.1, ease: 'back.out(1.5)' }))
      draw('#identity [class*="_scribble"] path', '#identity [class*="_collage"]')

      reveal('#demo h2', { y: 50, opacity: 0 })
      reveal('#demo ol li', (i) => ({ x: -30, opacity: 0, delay: i * 0.05 }))

      reveal('#applications h2', { y: 50, opacity: 0 })
      reveal('#applications figure', { clipPath: 'inset(14% 0% 0% 0%)', y: 60, opacity: 0, duration: 1.1 })
      reveal('#applications [class*="_shout"]', { x: -40, opacity: 0, delay: 0.25 })
      reveal('#applications [class*="_stickers"], #applications [class*="_sizes"]', { scale: 0.7, delay: 0.3, ease: 'back.out(2)' })

      reveal('footer [class*="_line"], footer svg', { y: 50, opacity: 0 })
    })

    // Keep trigger positions right when fonts load or the page height changes
    const later = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause()
    const observer = new ResizeObserver(() => later.restart(true))
    observer.observe(document.body)
    return () => observer.disconnect()
  })
}
