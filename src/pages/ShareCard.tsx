import { useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowLeft, Download } from 'lucide-react'
import { Picture } from '../components/ui/Picture'
import { Button } from '../components/ui/Button'
import { CopyButton } from '../components/ui/CopyButton'
import { Tilt } from '../components/motion/Tilt'
import { featured as p } from '../data/people'
import { downloadCard } from '../lib/renderCard'
import { ease, fadeUp, stagger } from '../lib/motion'

/** Frame 09 — the 1080² card, rendered live and responsive, with a real PNG export. */
export default function ShareCard() {
  const [busy, setBusy] = useState(false)
  return (
    <div className="grid min-h-dvh place-items-center bg-[#0b0f22] px-4 py-10">
      <div className="w-full max-w-[560px]">
        <Link to={`/u/unilag/${p.year}/${p.slug}`} className="group mb-6 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> Back to profile
        </Link>
        <Tilt max={6}>
          <motion.article
            initial={{ opacity: 0, y: 30, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, ease }}
            className="relative isolate aspect-square overflow-hidden rounded-2xl bg-ink text-white shadow-[0_40px_80px_-20px_rgb(0_0_0/0.6)]"
          >
            <motion.span animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 8, repeat: Infinity }} className="absolute -top-[18%] -left-[18%] -z-10 size-[55%] rounded-full bg-midnight" />
            <motion.span animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} className="absolute -right-[12%] -bottom-[12%] -z-10 size-[40%] rounded-full bg-midnight" />
            <motion.div variants={stagger(0.1, 0.4)} initial="hidden" animate="show" className="flex h-[92%] flex-col items-center justify-center px-[10%] text-center">
              <motion.div variants={fadeUp}>
                <Picture name={p.image} alt={p.name} className="size-[18vmin] max-h-[180px] max-w-[180px] rounded-full ring-4 ring-brand-soft" />
              </motion.div>
              <motion.h1 variants={fadeUp} className="mt-[5%] font-display text-[clamp(1.5rem,5vw,2.5rem)]">{p.name}</motion.h1>
              <motion.p variants={fadeUp} className="mt-2 flex items-center gap-2 text-[clamp(0.8rem,2vw,1.1rem)] text-[#b2b8cc]">
                <span className="size-[1.2em] rounded bg-brand" /> {p.university}
              </motion.p>
              <motion.span variants={fadeUp} className="mt-4 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold sm:text-sm">Class of {p.year}</motion.span>
              <motion.span variants={fadeUp} className="mt-[5%] h-px w-[60%] bg-brand" />
              <motion.p variants={fadeUp} className="mt-[5%] line-clamp-3 text-[clamp(0.85rem,2.2vw,1.25rem)] leading-snug text-[#c7cbe0]">“{p.quote}”</motion.p>
              <motion.p variants={fadeUp} className="mt-4 text-[clamp(0.7rem,1.6vw,0.9rem)] text-haze">Faculty of {p.faculty} · {p.department}</motion.p>
            </motion.div>
            <footer className="flex h-[8%] items-center justify-center gap-2 bg-black/25 text-xs sm:text-sm">
              <span className="size-3.5 rounded bg-brand" /> <strong className="font-semibold">ClassBook</strong> <span className="text-haze">· classbook.ng</span>
            </footer>
          </motion.article>
        </Tilt>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button icon={<Download className="size-4" />} loading={busy} onClick={async () => { setBusy(true); await downloadCard().finally(() => setBusy(false)) }}>
            Download PNG
          </Button>
          <CopyButton text={`https://classbook.ng/unilag/${p.year}/${p.slug}`} className="h-11 rounded-lg bg-white/10 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-white/15">
            Copy Link
          </CopyButton>
        </div>
      </div>
    </div>
  )
}
