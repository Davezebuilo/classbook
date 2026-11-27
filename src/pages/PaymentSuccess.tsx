import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { ease } from '../lib/motion'

const COLORS = ['#3d5cfc', '#7d2496', '#16a34a', '#f5b400', '#e8edff']

export default function PaymentSuccess() {
  const burst = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !burst.current) return
      // A short, contained confetti burst from behind the check — celebratory, gone in a second.
      const pieces = Array.from({ length: 28 }, (_, i) => {
        const el = document.createElement('span')
        el.className = 'absolute left-1/2 top-1/2 block rounded-[2px]'
        Object.assign(el.style, { width: `${6 + (i % 3) * 2}px`, height: `${4 + (i % 2) * 4}px`, background: COLORS[i % COLORS.length] })
        burst.current!.appendChild(el)
        return el
      })
      gsap.fromTo(
        pieces,
        { x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 },
        {
          x: () => gsap.utils.random(-170, 170),
          y: () => gsap.utils.random(-150, 60),
          rotate: () => gsap.utils.random(-260, 260),
          scale: 1,
          opacity: 0,
          duration: () => gsap.utils.random(1, 1.6),
          ease: 'power3.out',
          delay: 0.55,
          onComplete: () => pieces.forEach((p) => p.remove()),
        },
      )
    },
    { scope: burst },
  )

  return (
    <div className="grid min-h-[70dvh] place-items-center bg-canvas px-4 py-20">
      <motion.div initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, ease }} className="relative w-full max-w-[460px] rounded-[20px] border border-line bg-white px-8 py-12 text-center shadow-card">
        <div className="relative mx-auto size-16">
          <div ref={burst} aria-hidden className="pointer-events-none absolute inset-0" />
          <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: [0.6, 1.15, 1], opacity: 1 }} transition={{ duration: 0.6, ease, delay: 0.1 }} className="absolute inset-0 rounded-full border-2 border-success bg-[#e8f8ee]" />
          <motion.span aria-hidden initial={{ scale: 1, opacity: 0.5 }} animate={{ scale: 1.8, opacity: 0 }} transition={{ duration: 1.2, delay: 0.5, repeat: 2, repeatDelay: 0.6 }} className="absolute inset-0 rounded-full border-2 border-success" />
          <svg viewBox="0 0 24 24" className="relative size-16 p-4 text-success" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.45, ease: 'easeOut' }} />
          </svg>
        </div>
        <h1 className="mt-8 text-2xl font-bold text-ink">Payment Successful!</h1>
        <p className="mt-4 text-[15px] leading-6 text-body">Your profile builder is now unlocked. Time to create your yearbook profile.</p>
        <p className="mt-5 text-xs text-faint">A receipt has been sent to your email.</p>
        <Button to="/builder" className="mt-6" trailing={<ArrowRight className="size-4" />}>
          Build My Profile
        </Button>
      </motion.div>
    </div>
  )
}
