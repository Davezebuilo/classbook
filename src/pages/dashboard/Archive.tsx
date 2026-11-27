import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { BookOpenText, Eye, Network, PenLine, ScrollText } from 'lucide-react'
import { Picture } from '../../components/ui/Picture'
import { Button } from '../../components/ui/Button'
import { Toggle } from '../../components/ui/Toggle'
import { Segmented } from '../../components/ui/Segmented'
import { SplitHeadline } from '../../components/motion/SplitHeadline'
import { Reveal } from '../../components/motion/Reveal'
import { CountUp } from '../../components/motion/CountUp'
import { useToast } from '../../components/ui/Toast'
import { ease } from '../../lib/motion'

const classmates = [1, 2, 3, 4, 5].map((i) => `archive-classmate-${i}`)

export default function ArchiveVault() {
  const toast = useToast()
  const [visibility, setVisibility] = useState<'Public' | 'Private'>('Public')
  const [digest, setDigest] = useState(true)
  const [permanent, setPermanent] = useState(false)
  const bar = useRef<HTMLDivElement>(null)

  return (
    <div className="mx-auto max-w-[928px]">
      <p className="text-sm font-semibold tracking-[0.15em] text-brand uppercase">Legacy Records</p>
      <SplitHeadline className="mt-4 font-display text-5xl leading-[1.15] text-navy sm:text-[64px]">
        The Curator's <br /> Archive Vault.
      </SplitHeadline>
      <Reveal delay={0.3}>
        <p className="mt-10 max-w-lg text-lg leading-[30px] text-body">Manage your digital presence within the University's permanent records. Here, you define how future generations will discover your collegiate journey.</p>
      </Reveal>

      <div className="mt-20 grid gap-8 lg:grid-cols-[606px_1fr]">
        <Reveal className="rounded-lg bg-white p-6 shadow-card sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-xs">
              <h2 className="font-display text-2xl text-ink">Institutional Visibility</h2>
              <p className="mt-3 text-sm text-body">Control who can view your academic profile and digital signatures.</p>
            </div>
            <Segmented label="Profile visibility" value={visibility} options={['Public', 'Private'] as const} onChange={(v) => { setVisibility(v); toast(v === 'Public' ? 'Your profile is visible to everyone' : 'Only verified classmates can see you now') }} />
          </div>
          <div className="mt-14 divide-y divide-line/70">
            <label className="flex cursor-pointer items-center gap-4 pb-8">
              <Network className="size-5 shrink-0 text-ink" />
              <span className="flex-1">
                <span className="block font-semibold text-ink">Classmate Digest Inclusion</span>
                <span className="block text-xs text-body">Allow your profile to appear in the weekly alumni highlights.</span>
              </span>
              <Toggle label="Classmate digest inclusion" checked={digest} onChange={setDigest} />
            </label>
            <label className="flex cursor-pointer items-center gap-4 pt-8">
              <ScrollText className="size-5 shrink-0 text-ink" />
              <span className="flex-1">
                <span className="block font-semibold text-ink">Permanent Archival Status</span>
                <span className="block text-xs text-body">Enable historical preservation for university research archives.</span>
              </span>
              <Toggle label="Permanent archival status" checked={permanent} onChange={setPermanent} />
            </label>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="group relative isolate flex flex-col overflow-hidden rounded-lg bg-ink p-10 text-white shadow-lift">
          <span aria-hidden className="absolute -right-20 -bottom-20 -z-10 size-64 rounded-full bg-brand/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <motion.span whileHover={{ rotateY: 180 }} transition={{ duration: 0.8 }} className="inline-block w-fit">
            <BookOpenText className="size-8 text-brand" />
          </motion.span>
          <h2 className="mt-8 font-display text-2xl leading-8">Tactile <br /> Memories</h2>
          <p className="mt-6 text-sm leading-6 text-white/80">Order a premium, linen-bound physical copy of the 2024 Digital Yearbook. Embossed with the university crest in gold leaf.</p>
          <Button className="mt-8 w-fit" size="lg" onClick={() => toast('Print request received — we’ll email a proof')}>
            Request Physical Print
          </Button>
        </Reveal>

        <Reveal className="rounded-lg bg-mist/80 p-8">
          <p className="text-xs tracking-[0.15em] text-body uppercase">Archive Health</p>
          <p className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-4xl text-navy"><CountUp to={84} suffix="%" /></span>
            <span className="text-sm font-semibold text-brand">+12%</span>
          </p>
          <p className="mt-2 text-xs text-body">Your profile completeness for the final publication window.</p>
          <div ref={bar} className="mt-8 h-1.5 overflow-hidden rounded-full bg-line">
            <motion.div initial={{ width: 0 }} whileInView={{ width: '84%' }} viewport={{ once: true }} transition={{ duration: 1.6, ease, delay: 0.2 }} className="h-full rounded-full bg-brand" />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-lg bg-white p-8">
          <h2 className="font-display text-xl text-ink">Recent Interactions</h2>
          <ul className="mt-6 space-y-5">
            {[
              { icon: Eye, text: <>Profile viewed by <strong className="font-semibold">Career Services</strong></>, when: '2 hours ago' },
              { icon: PenLine, text: <>New signature received from <strong className="font-semibold">Sarah Jenkins</strong></>, when: 'Yesterday at 4:12 PM' },
            ].map(({ icon: Icon, text, when }, i) => (
              <li key={i} className="group flex items-center gap-4">
                <span className="grid size-10 place-items-center rounded-full bg-brand-soft text-brand transition-transform duration-300 ease-spring group-hover:scale-110"><Icon className="size-4" /></span>
                <span>
                  <span className="block text-sm text-ink">{text}</span>
                  <span className="block text-xs text-body">{when}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <section className="mt-24">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl text-navy">Classmates of 2024</h2>
          <Link to="/browse" className="text-sm font-semibold text-brand hover:underline">View Entire Directory</Link>
        </div>
        <Reveal.Group className="no-scrollbar -mx-4 mt-8 flex snap-x gap-6 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0" gap={0.06}>
          {classmates.map((c, i) => (
            <Reveal.Item key={c} className="w-[150px] shrink-0 snap-start sm:w-auto">
              <Link to="/browse" className="group block overflow-hidden rounded-lg transition-[transform,box-shadow] duration-500 ease-out-quint hover:-translate-y-2 hover:rotate-[-1deg] hover:shadow-lift">
                <Picture name={c} alt={`Classmate ${i + 1}`} className="aspect-[166/222]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
              </Link>
            </Reveal.Item>
          ))}
        </Reveal.Group>
      </section>
    </div>
  )
}
