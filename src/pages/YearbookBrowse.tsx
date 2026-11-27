import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, LayoutGrid, List, Lightbulb, SearchX, SlidersHorizontal, UserSearch } from 'lucide-react'
import { Picture } from '../components/ui/Picture'
import { Select } from '../components/ui/Field'
import { Reveal } from '../components/motion/Reveal'
import { graduates } from '../data/people'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { cn } from '../lib/cn'
import { springSnappy, springSoft } from '../lib/motion'

const years = ['2025', '2024', '2023', 'Archive'] as const

export default function YearbookBrowse() {
  const hero = useRef<HTMLElement>(null)
  const [year, setYear] = useState<string | null>(null)
  const [faculty, setFaculty] = useState('')
  const [q, setQ] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [pageNo, setPageNo] = useState(1)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.to('.crest', { rotate: 360, duration: 120, ease: 'none', repeat: -1 })
      gsap.to('.crest-wrap', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true } })
    },
    { scope: hero },
  )

  const results = useMemo(
    () =>
      graduates.filter(
        (g) =>
          (!year || (year === 'Archive' ? g.year < 2023 : g.year === +year)) &&
          (!faculty || g.faculty === faculty) &&
          (!q || g.name.toLowerCase().includes(q.toLowerCase())),
      ),
    [year, faculty, q],
  )
  const reset = () => { setYear(null); setFaculty(''); setQ('') }

  return (
    <>
      <section ref={hero} className="relative isolate overflow-hidden bg-ink text-white">
        <div className="crest-wrap absolute top-1/2 right-[4%] -z-10 -translate-y-1/2 opacity-[0.07]">
          <Picture name="unilag-crest" alt="" className="crest size-[368px] bg-transparent grayscale invert" />
        </div>
        <div className="mx-auto flex max-w-[1270px] items-center gap-5 px-6 pt-16 pb-28">
          <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...springSoft, delay: 0.1 }}>
            <Picture name="unilag-crest" alt="University of Lagos crest" priority className="size-14 rounded-full bg-white ring-4 ring-white/10" />
          </motion.div>
          <div>
            <motion.h1 initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="font-display text-3xl sm:text-4xl">
              University of Lagos
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-1 text-[15px] text-white/80">
              2,340 graduates on ClassBook
            </motion.p>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1270px] gap-10 px-6 py-14 lg:grid-cols-[272px_1fr] lg:gap-20">
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <h2 className="flex items-center gap-2.5 font-display text-lg text-ink">
            <SlidersHorizontal className="size-4.5 text-gold" /> Archive Filters
          </h2>
          <div>
            <p className="text-xs font-semibold tracking-tight text-body uppercase">Graduating Year</p>
            <LayoutGroup id="years">
              <div className="mt-3 flex flex-wrap gap-2">
                {years.map((y) => (
                  <button key={y} aria-pressed={year === y} onClick={() => { setYear((v) => (v === y ? null : y)); setPageNo(1) }} className={cn('relative h-8 rounded-md px-4 text-[13px] font-medium transition-colors', year === y ? 'text-white' : 'bg-mist text-body hover:bg-line')}>
                    {year === y && <motion.span layoutId="year-pill" transition={springSnappy} className="absolute inset-0 rounded-md bg-navy" />}
                    <span className="relative">{y}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
          </div>
          <Select label="Faculty / Department" tone="muted" value={faculty} onChange={(e) => setFaculty(e.target.value)} className="[&_label]:text-xs [&_label]:font-semibold [&_label]:uppercase">
            <option value="">All Faculties</option>
            {[...new Set(graduates.map((g) => g.faculty!))].map((x) => <option key={x}>{x}</option>)}
          </Select>
          <label className="block">
            <span className="text-xs font-semibold text-body uppercase">Search Name</span>
            <span className="relative mt-3 block">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Adebayo..." className="h-11 w-full rounded-lg bg-mist px-4 pr-10 text-sm outline-none ring-brand/25 transition-shadow placeholder:text-faint focus:ring-4" />
              <UserSearch className="absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-body" />
            </span>
          </label>
          <div className="rounded-xl bg-ink p-6 text-white">
            <Lightbulb className="size-5 text-[#7c93ff]" />
            <p className="mt-3 font-display text-lg">Did you know?</p>
            <p className="mt-2 text-xs leading-5 text-white/75">The 2024 archive features over 4,500 graduates across 5 institutions. Sign the guestbook to leave a lasting memory.</p>
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-body" aria-live="polite">
              Showing <strong className="font-semibold text-ink tabular-nums">{results.length === graduates.length ? '1,240' : results.length}</strong> graduates
            </p>
            <div role="radiogroup" aria-label="Layout" className="flex gap-1">
              {(['grid', 'list'] as const).map((v) => {
                const Icon = v === 'grid' ? LayoutGrid : List
                return (
                  <button key={v} role="radio" aria-checked={view === v} aria-label={`${v} view`} onClick={() => setView(v)} className={cn('relative grid size-9 place-items-center rounded-lg transition-colors', view === v ? 'text-ink' : 'text-faint hover:text-ink')}>
                    {view === v && <motion.span layoutId="view-pill" transition={springSnappy} className="absolute inset-0 rounded-lg bg-[#e1e3e4]" />}
                    <Icon className="relative size-5" />
                  </button>
                )
              })}
            </div>
          </div>

          <motion.ul layout className={cn('mt-6', view === 'grid' ? 'grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3' : 'flex flex-col gap-3')}>
            <AnimatePresence mode="popLayout">
              {results.map((g, i) => (
                <motion.li key={g.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }} exit={{ opacity: 0, scale: 0.94 }} transition={springSoft}>
                  <Link to={`/u/unilag/${g.year}/${g.slug}`} className={cn('group block', view === 'list' && 'flex items-center gap-5 rounded-xl bg-white p-3 shadow-xs transition-shadow hover:shadow-card')}>
                    <motion.div layout className={cn('relative overflow-hidden', view === 'grid' ? 'aspect-[283/353]' : 'size-16 shrink-0 rounded-lg')}>
                      <Picture name={g.image} alt={`Portrait of ${g.name}`} className="size-full" imgClassName="transition-[scale,filter] duration-[1.1s] ease-out-quint group-hover:scale-[1.06]" />
                      {view === 'grid' && (
                        <span className="absolute right-3 bottom-3 grid size-10 translate-y-3 place-items-center rounded-full bg-white text-ink opacity-0 shadow-lift transition-[opacity,translate] duration-300 ease-out-quint group-hover:translate-y-0 group-hover:opacity-100">
                          <ArrowUpRight className="size-5" />
                        </span>
                      )}
                    </motion.div>
                    <motion.div layout="position" className={view === 'grid' ? 'px-2 pt-5' : ''}>
                      <h3 className="font-display text-xl text-ink transition-colors group-hover:text-brand">{g.name}</h3>
                      <p className="mt-1 text-sm text-body">{g.department}</p>
                    </motion.div>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>

          <AnimatePresence>
            {results.length === 0 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-20 text-center">
                <SearchX className="size-10 text-faint" />
                <p className="mt-4 font-display text-xl text-ink">No graduates match those filters</p>
                <button onClick={reset} className="mt-3 text-sm font-medium text-brand hover:underline">Clear filters</button>
              </motion.div>
            )}
          </AnimatePresence>

          {results.length > 0 && (
            <Reveal>
              <nav aria-label="Pagination" className="mt-20 flex items-center justify-center gap-3">
                <button aria-label="Previous page" disabled={pageNo === 1} onClick={() => setPageNo((p) => p - 1)} className="grid h-11 w-10 place-items-center rounded-full border border-outline/30 text-brand transition-colors hover:bg-brand-soft disabled:opacity-40">
                  <ChevronLeft className="size-5" />
                </button>
                {[1, 2, 3, '…', 12].map((n, i) =>
                  n === '…' ? (
                    <span key={i} className="px-1 text-ink">…</span>
                  ) : (
                    <button key={i} aria-current={pageNo === n ? 'page' : undefined} onClick={() => setPageNo(n as number)} className={cn('relative grid size-10 place-items-center rounded-full text-base transition-colors', pageNo === n ? 'text-white' : 'text-ink hover:bg-mist')}>
                      {pageNo === n && <motion.span layoutId="page-dot" transition={springSnappy} className="absolute inset-0 rounded-full bg-brand" />}
                      <span className="relative">{n}</span>
                    </button>
                  ),
                )}
                <button aria-label="Next page" disabled={pageNo === 12} onClick={() => setPageNo((p) => p + 1)} className="grid h-11 w-10 place-items-center rounded-full border border-outline/30 text-brand transition-colors hover:bg-brand-soft disabled:opacity-40">
                  <ChevronRight className="size-5" />
                </button>
              </nav>
            </Reveal>
          )}
        </div>
      </div>
    </>
  )
}
