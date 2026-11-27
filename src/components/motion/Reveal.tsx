import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUp, stagger } from '../../lib/motion'

/** Fades + lifts children into view once. Wrap a list with `Reveal.Group` to stagger. */
export function Reveal({ children, className, delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'section' }) {
  const M = motion[as]
  return (
    <M className={className} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }} transition={{ delay }}>
      {children}
    </M>
  )
}

Reveal.Group = function RevealGroup({ children, className, gap = 0.08, as = 'div' }: { children: ReactNode; className?: string; gap?: number; as?: 'div' | 'ul' }) {
  const M = motion[as]
  return (
    <M className={className} variants={stagger(gap)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
      {children}
    </M>
  )
}

/** A child of Reveal.Group — inherits the stagger. */
Reveal.Item = function RevealItem({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'li' }) {
  const M = motion[as]
  return (
    <M className={className} variants={fadeUp}>
      {children}
    </M>
  )
}
