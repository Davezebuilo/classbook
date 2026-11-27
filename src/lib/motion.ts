import type { Transition, Variants } from 'framer-motion'

// One motion vocabulary for the whole product: quick in, soft landing.
export const ease = [0.22, 1, 0.36, 1] as const
export const springSnappy: Transition = { type: 'spring', stiffness: 520, damping: 32, mass: 0.7 }
export const springSoft: Transition = { type: 'spring', stiffness: 220, damping: 26 }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

export const page: Variants = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2, ease } },
}
