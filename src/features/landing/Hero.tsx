import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { SplitHeadline } from '../../components/motion/SplitHeadline'
import { CountUp } from '../../components/motion/CountUp'
import { universities } from '../../data/people'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'
import { ease } from '../../lib/motion'
import { cn } from '../../lib/cn'

const stats = [
  { to: 120, suffix: '+', label: 'Universities' },
  { to: 45000, suffix: '+', label: 'Students' },
  { to: 8, suffix: '', label: 'Countries' },
]

/** Cycles real university names through the placeholder so the input explains itself. */
function useTypewriter(words: string[], active: boolean) {
  const [text, setText] = useState('')
  useEffect(() => {
    if (!active || prefersReducedMotion()) return setText('')
    let w = 0, i = 0, deleting = false
    let id: ReturnType<typeof setTimeout>
    const tick = () => {
      const word = words[w]
      i += deleting ? -1 : 1
      setText(word.slice(0, i))
      let delay = deleting ? 28 : 55
      if (!deleting && i === word.length) { deleting = true; delay = 1600 }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 300 }
      id = setTimeout(tick, delay)
    }
    id = setTimeout(tick, 1200)
    return () => clearTimeout(id)
  }, [words, active])
  return text
}

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [cursor, setCursor] = useState(0)
  const typed = useTypewriter(universities, !query && !focused)
  const matches = useMemo(() => (query ? universities.filter((u) => u.toLowerCase().includes(query.toLowerCase())).slice(0, 5) : []), [query])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Blooms drift on their own and sink slower than the content as you scroll (depth).
      gsap.to('.hero-bloom-a', { x: 80, y: -40, duration: 10, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('.hero-bloom-b', { x: -60, y: 50, duration: 12, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('.hero-content', { yPercent: 18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    },
    { scope: root },
  )

  const go = (q = query) => navigate(`/browse${q ? `?q=${encodeURIComponent(q)}` : ''}`)

  return (
    <section ref={root} className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden className="hero-bloom-a absolute -top-40 -left-40 -z-10 size-[620px] rounded-full bg-brand/25 blur-[140px]" />
      <div aria-hidden className="hero-bloom-b absolute -right-40 bottom-0 -z-10 size-[520px] rounded-full bg-plum/25 blur-[140px]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />

      <div className="hero-content mx-auto flex max-w-[1440px] flex-col items-center px-6 pt-20 pb-16 text-center sm:pt-24">
        <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm font-semibold backdrop-blur">
          <motion.span animate={{ rotate: [0, -14, 10, 0] }} transition={{ delay: 1.4, duration: 0.8 }} aria-hidden>
            🎓
          </motion.span>
          Nigeria’s Digital Yearbook
        </motion.p>

        <SplitHeadline delay={0.15} className="mt-8 font-display text-[clamp(3rem,7vw,4.5rem)] leading-[1.1] tracking-[-0.02em]">
          Your Class. Your Story. <br />
          <em className="text-gradient pr-2">Forever.</em>
        </SplitHeadline>

        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.7, ease }} className="mt-8 max-w-[520px] text-lg leading-7 font-light text-[#b2b8cc]">
          Create a permanent digital yearbook profile for your graduating class. Find classmates. Be remembered.
        </motion.p>

        <motion.form
          role="search"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.7, ease }}
          onSubmit={(e) => { e.preventDefault(); go(matches[cursor] ?? query) }}
          className="relative mt-12 w-full max-w-[460px]"
        >
          <motion.div
            animate={{ scale: focused ? 1.03 : 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className={cn('flex items-center gap-3 rounded-xl border-4 bg-white p-1.5 pl-3 shadow-lift transition-colors', focused ? 'border-brand/40' : 'border-white/80')}
          >
            <Search className={cn('size-5 shrink-0 transition-colors', focused ? 'text-brand' : 'text-[#3d5cfc]')} />
            <label className="sr-only" htmlFor="uni-search">Search for your university</label>
            <input
              id="uni-search"
              value={query}
              autoComplete="off"
              role="combobox"
              aria-expanded={matches.length > 0}
              aria-controls="uni-list"
              onChange={(e) => { setQuery(e.target.value); setCursor(0) }}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 120)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') { e.preventDefault(); setCursor((c) => Math.min(c + 1, matches.length - 1)) }
                if (e.key === 'ArrowUp') { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)) }
              }}
              placeholder={typed ? `${typed}|` : 'Search for your university...'}
              className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-faint"
            />
            <motion.button whileTap={{ scale: 0.95 }} className="h-9 rounded-lg bg-brand px-6 text-base font-semibold text-white transition-colors hover:bg-brand-hover">
              Search
            </motion.button>
          </motion.div>
          <AnimatePresence>
            {focused && matches.length > 0 && (
              <motion.ul
                id="uni-list"
                role="listbox"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-xl bg-white p-1.5 text-left text-ink shadow-lift"
              >
                {matches.map((m, i) => (
                  <li key={m} role="option" aria-selected={i === cursor}>
                    <button type="button" onMouseEnter={() => setCursor(i)} onClick={() => go(m)} className={cn('flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors', i === cursor && 'bg-brand-soft text-brand')}>
                      <span className="size-2 rounded-sm bg-brand" />
                      {m}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
          <p className="mt-3 text-xs text-white/40">
            Can’t find yours?{' '}
            <a href="/request-university" onClick={(e) => { e.preventDefault(); navigate('/request-university') }} className="text-white/70 underline-offset-4 hover:text-white hover:underline">
              Request your university
            </a>
          </p>
        </motion.form>

        <dl className="mt-14 grid w-full max-w-[520px] grid-cols-3 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse items-center gap-1">
              <dt className="text-base text-haze sm:text-xl">{s.label}</dt>
              <dd className="font-stat text-3xl font-semibold sm:text-[39px]">
                <CountUp to={s.to} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
