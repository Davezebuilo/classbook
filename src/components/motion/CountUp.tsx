import { useRef } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'

/** Counts from 0 → `to` with GSAP when scrolled into view. Final text is server-correct for screen readers. */
export function CountUp({ to, suffix = '', className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const final = to.toLocaleString('en-US') + suffix
  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return
    const obj = { v: 0 }
    gsap.to(obj, {
      v: to,
      duration: 1.8,
      ease: 'expo.out',
      scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
      onUpdate: () => {
        if (ref.current) ref.current.textContent = Math.round(obj.v).toLocaleString('en-US') + suffix
      },
    })
  }, [to])
  return (
    <span ref={ref} className={className} aria-label={final}>
      {final}
    </span>
  )
}
