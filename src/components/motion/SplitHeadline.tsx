import { useRef, type ReactNode } from 'react'
import { gsap, prefersReducedMotion, SplitText, useGSAP } from '../../lib/gsap'
import { cn } from '../../lib/cn'

/**
 * Word-by-word masked rise for display headlines (GSAP SplitText).
 * Children keep their own spans (e.g. the gradient "Forever."), SplitText splits inside them.
 */
export function SplitHeadline({ children, className, as: Tag = 'h1', delay = 0.1, onScroll }: { children: ReactNode; className?: string; as?: 'h1' | 'h2'; delay?: number; onScroll?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useGSAP(
    () => {
      if (!ref.current) return
      if (prefersReducedMotion()) return gsap.set(ref.current, { autoAlpha: 1 })
      const split = SplitText.create(ref.current, { type: 'words,lines', mask: 'lines', linesClass: 'pb-[0.08em]', wordsClass: 'split-word' })
      gsap.set(ref.current, { autoAlpha: 1 })
      gsap.from(split.words, {
        yPercent: 110,
        rotate: 4,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.06,
        delay,
        scrollTrigger: onScroll ? { trigger: ref.current, start: 'top 85%', once: true } : undefined,
      })
      return () => split.revert()
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={cn('invisible', className)}>
      {children}
    </Tag>
  )
}
