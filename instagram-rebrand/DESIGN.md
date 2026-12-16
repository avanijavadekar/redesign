# Design rules
1. Colours, type, spacing and corners come from `src/styles/tokens.css`.
2. Two surfaces: cream and ink. No gradients.
3. Every section sits on the shared `.grid`, left aligned, with asymmetric column spans.
4. Rounded-square shapes echo the camera. Don't wrap content in card after card.
5. Rose is for large type and shapes on cream, not body text.

# Animation roles
- Motion: taps, toggles, demo screen transitions.
- GSAP + ScrollTrigger: scroll sequences (import from `src/lib/gsap.js`).
- Lenis: page scrolling only. Add `data-lenis-prevent` to inner scroll areas.
- Never let two libraries animate the same element.
- React Bits (JS + CSS) first; adapt Motion Primitives if needed. Check reduced motion.
