import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Physical-feeling 3D tilt with a moving sheen — for "objects" (cards you'd hold), never for layout panels. */
export function Tilt({ children, className, max = 8, rest = 0 }: { children: ReactNode; className?: string; max?: number; rest?: number }) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const cfg = { stiffness: 180, damping: 18 }
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), cfg)
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), cfg)
  const sheenX = useTransform(px, [0, 1], ['0%', '100%'])
  const sheenY = useTransform(py, [0, 1], ['0%', '100%'])
  const sheen = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgb(255 255 255 / 0.35), transparent 55%)`
  return (
    <div className={cn('[perspective:1000px]', className)}>
      <motion.div
        className="relative [transform-style:preserve-3d]"
        style={reduce ? { rotate: rest } : { rotateX, rotateY, rotate: rest }}
        whileHover={reduce ? undefined : { rotate: 0, scale: 1.02 }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          px.set((e.clientX - r.left) / r.width)
          py.set((e.clientY - r.top) / r.height)
        }}
        onPointerLeave={() => {
          px.set(0.5)
          py.set(0.5)
        }}
      >
        {children}
        {!reduce && <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-300 [div:hover>&]:opacity-100" style={{ background: sheen }} />}
      </motion.div>
    </div>
  )
}
