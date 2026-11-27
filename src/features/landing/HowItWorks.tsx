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
      // GSAP drives the wrappers (.how-step / .how-pop); hover transitions live on the elements inside,
      // so CSS transitions and GSAP never fight over the same transform.
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.how-grid', start: 'top 85%', once: true } })
      tl.fromTo('.how-step', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15, clearProps: 'transform' })
        .fromTo('.how-pop', { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(3)', stagger: 0.15, clearProps: 'transform' }, 0.25)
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
      <ol className="how-grid mt-16 grid gap-6 md:grid-cols-3 md:gap-10">
        {steps.map((s, i) => (
          <li key={s.title} className="how-step">
            <article className="group h-full rounded-xl border border-line bg-[#f9f9f9] p-7 transition-[translate,box-shadow,background-color] duration-500 ease-out-quint hover:-translate-y-1.5 hover:bg-white hover:shadow-card">
              <span className="how-pop inline-block">
                <span className="grid size-11 place-items-center rounded-lg bg-brand text-lg font-bold text-white shadow-brand transition-[rotate,scale] duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-7 font-display text-xl text-ink">{s.title}</h3>
              <p className="mt-3 text-sm leading-[22px] text-muted">{s.body}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
