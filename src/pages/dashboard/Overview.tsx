import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronRight, Download, Link2, Quote, Sparkles } from 'lucide-react'
import { Picture } from '../../components/ui/Picture'
import { Button } from '../../components/ui/Button'
import { CopyButton } from '../../components/ui/CopyButton'
import { CountUp } from '../../components/motion/CountUp'
import { Reveal } from '../../components/motion/Reveal'
import { Tilt } from '../../components/motion/Tilt'
import { useToast } from '../../components/ui/Toast'
import { featured, me } from '../../data/people'
import { downloadCard } from '../../lib/renderCard'
import { springSoft } from '../../lib/motion'

const joined = [
  { name: 'Elena Rodriguez', when: 'joined 2h ago', image: 'classmate-elena' },
  { name: 'Marcus Thorne', when: 'joined 5h ago', image: 'classmate-marcus' },
  { name: 'Sarah Chen', when: 'joined yesterday', image: 'classmate-sarah' },
]
const recent = [
  { id: 'a', name: 'Sarah Chen', when: '3M AGO', text: '"Hey Julian! Just saw your philosophy thesis on the archive — it still gives me chills."', image: 'nudge-sarah' },
  { id: 'b', name: 'David Kim', when: '1H AGO', text: '"Julian, remember the debate tournament in second year? We should plan a reunion."', image: 'nudge-david' },
]

export default function Overview() {
  const toast = useToast()
  const [nudges, setNudges] = useState(recent)
  const [downloading, setDownloading] = useState(false)

  return (
    <div className="mx-auto max-w-[1040px]">
      <Reveal>
        <h1 className="font-display text-5xl tracking-[-0.02em] text-navy sm:text-[52px]">Welcome back, {me.first}.</h1>
        <p className="mt-4 text-lg text-body">
          <CountUp to={1240} className="font-semibold text-brand tabular-nums" /> visits to your archive this month.{' '}
          <span className="text-brand">•</span> Your legacy is growing.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-[292px_1fr] lg:gap-[104px]">
        <div className="space-y-8">
          <Reveal className="rounded-xl bg-white p-8 text-center shadow-card">
            <div className="relative mx-auto size-24">
              <motion.span aria-hidden animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }} className="absolute -inset-1 rounded-full bg-[conic-gradient(from_0deg,var(--color-brand),var(--color-plum),var(--color-brand))]" />
              <Picture name="avatar-chinedu-illustrated" alt="Your profile photo" className="relative size-24 rounded-full ring-4 ring-white" />
            </div>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold tracking-wide text-brand">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-brand/60" />
                <span className="relative size-2 rounded-full bg-brand" />
              </span>
              PUBLISHED
            </span>
            <h2 className="mt-2 font-display text-2xl text-ink">Chinedu Okafor</h2>
            <p className="mt-1 text-sm text-body">Applied Philosophy & Ethics</p>
            <Button to="/dashboard/profile" variant="ghost" size="lg" className="mt-6 w-full bg-mist text-base text-ink hover:bg-line">
              Edit Profile
            </Button>
          </Reveal>

          <Reveal delay={0.1} className="rounded-xl bg-mist p-6">
            <p className="text-xs tracking-[0.12em] text-body uppercase">Classmates joined</p>
            <ul className="mt-5 space-y-1">
              {joined.map((c) => (
                <li key={c.name}>
                  <Link to="/browse" className="group -mx-2 flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-white">
                    <Picture name={c.image} alt="" className="size-10 rounded-full" />
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-ink">{c.name}</span>
                      <span className="block text-xs text-body">{c.when}</span>
                    </span>
                    <ArrowRight className="size-4 text-faint transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="space-y-12">
          <Reveal delay={0.1} className="grid overflow-hidden rounded-[20px] bg-ink text-white md:grid-cols-2">
            <div className="flex flex-col p-10">
              <p className="font-display text-lg text-brand">Class of 2025</p>
              <h2 className="mt-2 font-display text-5xl leading-[1.05]">Chinedu Okafor</h2>
              <Quote className="mt-6 size-7 fill-white/40 text-transparent" />
              <p className="mt-3 text-sm leading-6 text-white/85">{featured.quote}</p>
              <div className="mt-10 flex flex-col items-start gap-4">
                <Button size="sm" icon={<Download className="size-4" />} loading={downloading} onClick={async () => { setDownloading(true); await downloadCard().finally(() => setDownloading(false)); toast('Card saved to your downloads') }}>
                  Download PNG
                </Button>
                <CopyButton text="https://classbook.ng/unilag/2024/chinedu-okafor" className="h-9 rounded-lg bg-brand-soft px-4 text-sm font-semibold text-brand transition-colors hover:bg-white">
                  <Link2 className="size-4" /> Copy Link
                </CopyButton>
              </div>
            </div>
            <div className="relative isolate flex min-h-[420px] flex-col items-center justify-center gap-8 overflow-hidden p-8">
              <Picture name={featured.image} alt="" className="absolute inset-0 -z-10 bg-transparent opacity-60 blur-[1px]" imgClassName="scale-110" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight/80 via-midnight/50 to-midnight/40" />
              <Tilt rest={2} className="w-[230px]">
                <div className="rounded-lg bg-white p-5 pb-6 text-center shadow-lift">
                  <span className="mb-3 ml-auto grid size-6 place-items-center rounded-full bg-brand-soft text-brand"><Sparkles className="size-3" /></span>
                  <Picture name={featured.image} alt="" className="mx-auto aspect-[132/134] w-[132px]" />
                  <p className="mt-4 font-display text-lg text-ink">Chinedu Okafor</p>
                  <p className="text-[9px] tracking-[0.2em] text-brand uppercase">University of Lagos</p>
                </div>
              </Tilt>
              <Button to="/card/chinedu-okafor" variant="white" className="h-11 px-6 text-lg font-normal">Share Legacy</Button>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="rounded-xl border border-line/60 bg-white p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-serif text-[26px] text-ink">Recent Nudges</h2>
                <p className="mt-1 text-sm text-body">Classmates reaching out to share a memory.</p>
              </div>
              <Link to="/dashboard/nudges" className="group mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                View All Nudges <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {nudges.map((n) => (
                  <motion.article key={n.id} layout exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }} transition={springSoft} className="flex gap-4 rounded-lg border border-line/70 bg-canvas p-6">
                    <Picture name={n.image} alt="" className="size-12 shrink-0 rounded-full" />
                    <div className="min-w-0">
                      <p className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold text-ink">{n.name}</span>
                        <span className="text-[10px] text-body">{n.when}</span>
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm leading-6 text-body">{n.text}</p>
                      <div className="mt-4 flex gap-2">
                        <Button to="/dashboard/nudges" size="xs">Reply</Button>
                        <Button size="xs" variant="outline" onClick={() => { setNudges((x) => x.filter((y) => y.id !== n.id)); toast(`Archived ${n.name.split(' ')[0]}’s nudge`) }}>
                          Archive
                        </Button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
              {nudges.length === 0 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full py-6 text-center text-sm text-faint">
                  All caught up. Nudges you archive live in your Archive.
                </motion.p>
              )}
            </motion.div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
