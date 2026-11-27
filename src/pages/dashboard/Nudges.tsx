import { useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownWideNarrow, Heart, History, ListFilter, PartyPopper, Send, Sparkles, Image as ImageIcon } from 'lucide-react'
import { Picture } from '../../components/ui/Picture'
import { Button } from '../../components/ui/Button'
import { Magnetic } from '../../components/motion/Magnetic'
import { useToast } from '../../components/ui/Toast'
import { nudges } from '../../data/people'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'
import { cn } from '../../lib/cn'
import { springSnappy } from '../../lib/motion'

const railIcon = [Heart, ImageIcon, Sparkles]

/** Reply field: the send button wakes up when there's text; on send the message lifts away and a sent chip remains. */
function Reply({ to }: { to: string }) {
  const [text, setText] = useState('')
  const [sent, setSent] = useState<string[]>([])
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    setSent((s) => [...s, text.trim()])
    setText('')
  }
  return (
    <div className="flex-1">
      <AnimatePresence initial={false}>
        {sent.map((m, i) => (
          <motion.p key={i} initial={{ opacity: 0, y: 16, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={springSnappy} className="mb-2 ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2 text-sm text-white">
            {m}
          </motion.p>
        ))}
      </AnimatePresence>
      <form onSubmit={submit} className="flex h-[42px] items-center rounded-lg bg-mist pr-1.5 pl-4 ring-brand/25 transition-shadow focus-within:bg-white focus-within:ring-4">
        <label className="sr-only" htmlFor={`reply-${to}`}>Reply to {to}</label>
        <input id={`reply-${to}`} value={text} onChange={(e) => setText(e.target.value)} placeholder={`Write a reply to ${to}...`} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
        <motion.button whileTap={{ scale: 0.85, rotate: -12 }} aria-label="Send reply" disabled={!text.trim()} className={cn('grid size-7 place-items-center rounded-md text-white transition-[background-color,opacity]', text.trim() ? 'bg-brand' : 'bg-brand/40')}>
          <Send className="size-3.5" />
        </motion.button>
      </form>
    </div>
  )
}

/** Heart with a little particle burst on first press. */
function SendHeart() {
  const [sent, setSent] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const burst = () => {
    if (sent) return
    setSent(true)
    if (prefersReducedMotion() || !btn.current) return
    const r = btn.current.getBoundingClientRect()
    for (let i = 0; i < 10; i++) {
      const h = document.createElement('span')
      h.textContent = '♥'
      Object.assign(h.style, { position: 'fixed', left: `${r.left + 22}px`, top: `${r.top + 8}px`, color: i % 2 ? '#3d5cfc' : '#7d2496', fontSize: '14px', pointerEvents: 'none', zIndex: '60' })
      document.body.appendChild(h)
      gsap.to(h, { x: gsap.utils.random(-60, 60), y: gsap.utils.random(-90, -30), rotate: gsap.utils.random(-45, 45), opacity: 0, scale: gsap.utils.random(0.6, 1.4), duration: 0.9, ease: 'power2.out', onComplete: () => h.remove() })
    }
  }
  return (
    <motion.button ref={btn} onClick={burst} whileTap={{ scale: 0.92 }} className={cn('inline-flex h-8 items-center gap-2 rounded-md px-4 text-[11px] font-bold tracking-[0.1em] uppercase transition-colors', sent ? 'bg-brand-soft text-brand' : 'bg-brand text-white hover:bg-brand-hover')}>
      <motion.span animate={sent ? { scale: [1, 1.5, 1] } : {}} transition={{ duration: 0.4 }}>
        <Heart className={cn('size-3.5', sent ? 'fill-brand' : 'fill-white')} />
      </motion.span>
      {sent ? 'Heart sent' : 'Send heart'}
    </motion.button>
  )
}

export default function Nudges() {
  const root = useRef<HTMLDivElement>(null)
  const toast = useToast()
  const [sort, setSort] = useState<'Latest' | 'Oldest'>('Latest')
  const list = sort === 'Latest' ? nudges : [...nudges].reverse()

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo('.rail', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } })
      gsap.utils.toArray<HTMLElement>('.nudge').forEach((el) => {
        gsap.from(el, { x: 30, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
        gsap.from(el.querySelector('.node'), { scale: 0, duration: 0.5, ease: 'back.out(3)', scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
      })
    },
    { scope: root, dependencies: [sort] },
  )

  return (
    <div ref={root} className="mx-auto max-w-[1000px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[42px] leading-tight text-ink">Classmate Nudges</h1>
          <p className="mt-1 text-sm text-body">A curated timeline of people thinking of you.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" icon={<ListFilter className="size-4" />}>Filter</Button>
          <Button variant="outline" size="sm" icon={<ArrowDownWideNarrow className={cn('size-4 transition-transform', sort === 'Oldest' && 'rotate-180')} />} onClick={() => setSort((s) => (s === 'Latest' ? 'Oldest' : 'Latest'))}>
            {sort}
          </Button>
        </div>
      </div>

      <motion.ol layout className="timeline relative mt-10 space-y-8 pl-10 sm:pl-12">
        <span aria-hidden className="rail absolute top-2 bottom-2 left-[11px] w-px origin-top bg-gradient-to-b from-brand via-line to-transparent" />
        {list.map((n, i) => {
          const Icon = railIcon[nudges.indexOf(n)]
          return (
            <motion.li layout key={n.id} className="nudge relative">
              <span className={cn('node absolute top-6 -left-10 grid size-6 place-items-center rounded-full sm:-left-12', i === 0 ? 'bg-brand text-white' : 'bg-mist text-body')}>
                <Icon className="size-3" />
              </span>
              <article className={cn('relative overflow-hidden rounded-xl bg-white p-6 shadow-xs transition-shadow duration-500 hover:shadow-card sm:p-8', 'quote' in n && 'border-l-2 border-brand/30')}>
                {'isNew' in n && <span aria-hidden className="absolute -top-16 -right-16 size-40 rounded-full bg-[radial-gradient(circle,rgb(245_180_0/0.15),transparent_70%)]" />}
                <div className="flex flex-col gap-6 sm:flex-row">
                  <div className="shrink-0 text-center">
                    <Picture name={n.image} alt={`Portrait of ${n.name}`} className={'quote' in n ? 'size-[116px] rounded-full ring-4 ring-mist' : 'h-[171px] w-[128px] rounded-lg'} />
                    <p className="mt-3 text-[10px] tracking-[0.12em] text-brand/60 uppercase">{n.tag}</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-display text-2xl text-ink">{n.name}</h2>
                        <p className="text-xs text-body">{n.when} • {n.dept}</p>
                      </div>
                      {'isNew' in n && <span className="rounded-full bg-brand-soft px-3 py-1 text-[9px] font-bold tracking-wider text-brand uppercase">New nudge</span>}
                    </div>
                    {'quote' in n ? (
                      <blockquote className="mt-5 rounded-r-lg border-l-2 border-brand/40 bg-mist/70 px-4 py-3 font-serif text-[15px] leading-6 font-semibold text-ink">“{n.text}”</blockquote>
                    ) : (
                      <p className="mt-5 text-base leading-7 text-ink">{n.text}</p>
                    )}
                    <div className="mt-6 flex flex-wrap items-end gap-4">
                      {'quote' in n ? (
                        <div className="ml-auto"><SendHeart /></div>
                      ) : (
                        <>
                          <Reply to={n.name.split(' ')[0]} />
                          <button className="group mb-3 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-brand uppercase">
                            <History className="size-3.5 transition-transform duration-500 group-hover:-rotate-[360deg]" /> View threads
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </motion.li>
          )
        })}
      </motion.ol>

      <div className="mt-16 border-t border-line pt-14 text-center">
        <p className="font-serif text-lg text-body italic">Feeling nostalgic?</p>
        <Magnetic className="mt-5 inline-block">
          <Button size="lg" icon={<PartyPopper className="size-5" />} onClick={() => toast('Pick a classmate from the directory to nudge')} className="shadow-brand">
            Nudge a Classmate
          </Button>
        </Magnetic>
      </div>
    </div>
  )
}
