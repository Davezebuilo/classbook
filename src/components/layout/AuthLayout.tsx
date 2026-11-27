import { useRef, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { SplitHeadline } from '../motion/SplitHeadline'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'
import { ease } from '../../lib/motion'

type Props = {
  title: string
  accent: string
  copy: string
  /** Content pinned to the bottom of the dark panel (stats, trust badges…). */
  footer?: ReactNode
  children: ReactNode
}

/** The split "dark story / light form" layout shared by sign-in, sign-up and university registration. */
export function AuthLayout({ title, accent, copy, footer, children }: Props) {
  const panel = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // The bloom drifts slowly so the panel feels alive without demanding attention.
      gsap.to('.auth-bloom', { xPercent: 18, yPercent: -12, scale: 1.15, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    },
    { scope: panel },
  )

  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1fr]">
      <div ref={panel} className="relative isolate flex flex-col overflow-hidden bg-ink px-6 pt-8 pb-10 text-white sm:px-16 lg:min-h-dvh">
        <div aria-hidden className="auth-bloom absolute -left-1/3 top-1/4 -z-10 size-[640px] rounded-full bg-brand/25 blur-[120px]" />
        <button
          onClick={() => (history.length > 1 ? navigate(-1) : navigate('/'))}
          className="group inline-flex w-fit items-center gap-2 text-sm text-white/90 transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4.5 transition-transform duration-300 ease-out-quint group-hover:-translate-x-1" /> Back
        </button>
        <div className="mt-10 flex justify-center lg:mt-14">
          <Logo dark />
        </div>
        <div className="mx-auto mt-12 max-w-md text-center lg:mt-20">
          <SplitHeadline className="font-display text-5xl leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-[64px]">
            {title} <br />
            <em className="text-gradient">{accent}</em>
          </SplitHeadline>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7, ease }} className="mt-7 text-lg leading-7 text-[#b2b8cc]">
            {copy}
          </motion.p>
        </div>
        {footer && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-14 lg:mt-auto">
            {footer}
          </motion.div>
        )}
      </div>
      <div className="flex items-center justify-center bg-canvas px-4 py-12 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
          className="w-full max-w-[440px] rounded-2xl border border-line bg-white p-7 shadow-card sm:p-8"
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}

export function AuthHeading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-5">
      <h2 className="font-display text-2xl text-ink">{title}</h2>
      <p className="mt-3 text-[13px] leading-5 text-muted">{sub}</p>
    </div>
  )
}

export function AuthSwitch({ text, cta, to }: { text: string; cta: string; to: string }) {
  return (
    <p className="mt-4 text-center text-[13px] text-muted">
      {text}{' '}
      <Link to={to} className="font-medium text-brand underline-offset-4 hover:underline">
        {cta}
      </Link>
    </p>
  )
}
