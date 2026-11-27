import { useRef } from 'react'
import { SplitHeadline } from '../../components/motion/SplitHeadline'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'

const steps = [
  { title: 'Find Your University', body: 'Search for your school or request it to be added to ClassBook. Any Nigerian university can join.' },
  { title: 'Create Your Profile', body: 'Sign up, pay a one-time fee of ₦500, and build your yearbook profile with photos, quotes, and shoutouts.' },
  { title: 'Get Discovered', body: 'Your profile is live forever. Classmates from any era can find and reconnect with you.' },
]

export function HowItWorks() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // A thread draws across the three steps as you scroll; each card "arrives" as the thread reaches it.
      // Only the thread is scrubbed; content entrances are timed so nothing is ever left half-visible mid-scroll.
      gsap.fromTo('.how-thread', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.how-grid', start: 'top 75%', end: 'bottom 45%', scrub: 0.6 } })
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.how-grid', start: 'top 80%', once: true } })
      gsap.utils.toArray<HTMLElement>('.how-card').forEach((card, i) => {
        tl.from(card, { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, i * 0.15)
        tl.from(card.querySelector('.how-num'), { scale: 0, rotate: -90, duration: 0.6, ease: 'back.out(3)' }, i * 0.15 + 0.25)
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="mx-auto max-w-[1216px] px-6 py-24 lg:py-32">
      <div className="text-center">
        <SplitHeadline as="h2" onScroll className="font-display text-5xl text-ink sm:text-[56px]">
          How It Works
        </SplitHeadline>
        <p className="mt-6 text-lg font-medium text-[#a4a8b8]">Three simple steps to preserve your graduating class forever.</p>
      </div>
      <div className="how-grid relative mt-16 grid gap-6 md:grid-cols-3 md:gap-10">
        <div aria-hidden className="how-thread absolute top-[52px] right-[16%] left-[16%] hidden h-px origin-left bg-gradient-to-r from-brand via-brand/50 to-plum md:block" />
        {steps.map((s, i) => (
          <article key={s.title} className="how-card group relative rounded-xl border border-line bg-[#f9f9f9] p-7 transition-[transform,box-shadow,background-color] duration-500 ease-out-quint hover:-translate-y-1.5 hover:bg-white hover:shadow-card">
            <span className="how-num grid size-11 place-items-center rounded-lg bg-brand text-lg font-bold text-white shadow-brand transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110">
              {i + 1}
            </span>
            <h3 className="mt-7 font-display text-xl text-ink">{s.title}</h3>
            <p className="mt-3 text-sm leading-[22px] text-muted">{s.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
