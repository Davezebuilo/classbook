import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { motion } from 'framer-motion'
import { AtSign, BadgeCheck, BellRing, Compass, Globe, Link2, MessagesSquare, Share2, Medal } from 'lucide-react'
import { Picture } from '../components/ui/Picture'
import { Button } from '../components/ui/Button'
import { CopyButton } from '../components/ui/CopyButton'
import { SplitHeadline } from '../components/motion/SplitHeadline'
import { Reveal } from '../components/motion/Reveal'
import { Tilt } from '../components/motion/Tilt'
import { RememberMeModal } from '../features/profile/RememberMeModal'
import { featured, graduates } from '../data/people'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { ease } from '../lib/motion'
import linkedin from '../assets/icons/linkedin.svg'
import instagram from '../assets/icons/instagram.svg'
import xLogo from '../assets/icons/x.svg'

export default function PublicProfile() {
  const { uni = 'unilag', year = '2024', slug = featured.slug } = useParams()
  // Any graduate from the directory opens with the featured profile's long-form content (demo data).
  const g = graduates.find((x) => x.slug === slug)
  const p = { ...featured, name: g?.name ?? featured.name, image: g?.image ?? featured.image, year: g?.year ?? featured.year }
  const [first, ...rest] = p.name.split(' ')
  const url = `classbook.ng/${uni}/${year}/${slug}`
  const [nudge, setNudge] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Portrait unveils like a print being pulled from a sleeve, then drifts gently against scroll.
      gsap.fromTo('.portrait', { clipPath: 'inset(100% 0 0 0 round 60px 6px 60px 60px)' }, { clipPath: 'inset(0% 0 0 0 round 60px 6px 60px 60px)', duration: 1.3, ease: 'expo.out', delay: 0.1 })
      gsap.from('.portrait img', { scale: 1.25, duration: 1.6, ease: 'expo.out', delay: 0.1 })
      gsap.to('.portrait-inner', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.portrait', start: 'top top', end: 'bottom top', scrub: true } })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="bg-canvas">
      <p className="pt-3 text-center text-xs text-faint">{url}</p>

      <section className="mx-auto grid max-w-[1240px] gap-12 px-6 pt-8 pb-20 lg:grid-cols-[467px_1fr] lg:gap-20">
        <div className="relative">
          <div className="portrait overflow-hidden [clip-path:inset(0_round_60px_6px_60px_60px)]">
            <div className="portrait-inner">
              <Picture name={p.image} alt={`Graduation portrait of ${p.name}`} priority className="aspect-[467/583]" />
            </div>
          </div>
          <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, ease }} className="absolute right-[-22px] bottom-[-24px] flex flex-col gap-1 rounded-xl bg-white p-2 shadow-lift">
            <CopyButton text={`https://${url}`} label="Share profile" className="grid size-10 place-items-center rounded-lg text-brand transition-colors hover:bg-brand-soft">
              <Share2 className="size-5" />
            </CopyButton>
            <button aria-label="View on the public web" className="grid size-10 place-items-center rounded-lg text-brand transition-colors hover:bg-brand-soft">
              <Globe className="size-5" />
            </button>
          </motion.div>
        </div>

        <div className="lg:pt-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-body">
            Class of {p.year}
          </motion.p>
          <SplitHeadline className="mt-3 font-display text-6xl leading-[0.95] text-navy sm:text-[80px]">
            {first} <br />
            {rest.join(' ')}
          </SplitHeadline>
          <Reveal.Group className="mt-12 grid max-w-lg grid-cols-2 gap-8">
            <Reveal.Item>
              <p className="text-xs text-body">Faculty</p>
              <p className="mt-1 font-display text-base text-navy">{p.faculty}</p>
            </Reveal.Item>
            <Reveal.Item>
              <p className="text-xs text-body">Department</p>
              <p className="mt-1 font-display text-base text-navy">{p.department}</p>
            </Reveal.Item>
          </Reveal.Group>
          <Reveal delay={0.2} className="relative mt-12 max-w-[560px]">
            <span aria-hidden className="pointer-events-none absolute right-6 -bottom-16 font-display text-[180px] leading-none text-brand/10">”</span>
            <blockquote className="relative font-serif text-xl leading-[1.6] font-semibold text-ink">“{p.quote}”</blockquote>
          </Reveal>
          <Reveal delay={0.3} className="mt-12 flex items-center gap-5">
            <Button onClick={() => setNudge(true)} icon={<BellRing className="size-4.5 group-hover/btn:animate-[ring_0.8s_ease-in-out]" />} className="h-12 px-6">
              Remember me?
            </Button>
            <a href={`mailto:hello@classbook.ng?subject=${encodeURIComponent(`Hi ${first}`)}`} aria-label={`Email ${first}`} className="grid size-11 place-items-center rounded-full bg-mist text-brand transition-[transform,background-color] hover:scale-110 hover:bg-brand-soft">
              <AtSign className="size-5" />
            </a>
            <CopyButton text={`https://${url}`} className="size-11 rounded-full bg-mist text-brand transition-[transform,background-color] hover:scale-110 hover:bg-brand-soft">
              <Link2 className="size-5" />
            </CopyButton>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 pb-24">
        <Reveal className="flex items-center gap-12">
          <h2 className="shrink-0 font-display text-3xl text-navy">Yearbook Highlights</h2>
          <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} className="h-px flex-1 origin-left bg-line" />
        </Reveal>
        <Reveal.Group className="mt-12 grid gap-6 lg:grid-cols-[396px_1fr]">
          <Reveal.Item className="rounded-lg border-l-4 border-brand bg-mist p-8 transition-transform duration-500 ease-out-quint hover:-translate-y-1">
            <Medal className="size-6 text-brand" />
            <h3 className="mt-6 font-display text-lg text-navy">Most likely to…</h3>
            <p className="mt-4 text-sm leading-6 text-body">{p.mostLikelyTo}</p>
          </Reveal.Item>
          <Reveal.Item className="group relative overflow-hidden rounded-lg bg-navy p-8 text-white">
            <Compass className="size-6 text-brand transition-transform duration-[1.2s] ease-out-quint group-hover:rotate-[200deg]" />
            <h3 className="mt-6 font-display text-lg">Where I'm headed</h3>
            <p className="mt-4 max-w-lg text-base leading-7 text-[#708ab5]">{p.headed}</p>
          </Reveal.Item>
          <Reveal.Item className="rounded-lg bg-white p-8 shadow-card">
            <h3 className="flex items-center gap-2 font-display text-lg text-navy">
              <MessagesSquare className="size-5 text-gold" /> Shoutouts
            </h3>
            <ul className="mt-6 space-y-6">
              {p.shoutouts.map((s) => (
                <li key={s.name} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist font-display text-sm text-navy">{s.name[0]}</span>
                  <div>
                    <p className="text-xs font-bold text-navy">{s.name}</p>
                    <p className="text-sm text-body italic">“{s.text}”</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal.Item>
          <Reveal.Item className="rounded-lg bg-brand-soft p-8">
            <h3 className="font-display text-lg text-brand">Social Archives</h3>
            <ul className="mt-6 space-y-4 text-sm text-brand">
              {[
                { icon: linkedin, label: `LinkedIn / ${p.socials.linkedin}` },
                { icon: instagram, label: `Instagram / @${p.socials.instagram}` },
                { icon: xLogo, label: `X / @${p.socials.x}` },
              ].map((s) => (
                <li key={s.label}>
                  <a href="#" onClick={(e) => e.preventDefault()} className="group inline-flex items-center gap-3">
                    <img src={s.icon} alt="" className="size-4 opacity-80 transition-transform group-hover:scale-110 [filter:brightness(0)_saturate(100%)_invert(29%)_sepia(94%)_saturate(3000%)_hue-rotate(225deg)]" />
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-center gap-2 border-t border-brand/15 pt-5 text-[11px] font-medium tracking-[0.1em] text-brand uppercase">
              Profile identity verified <BadgeCheck className="size-4" />
            </p>
          </Reveal.Item>
        </Reveal.Group>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 pb-24">
        <Reveal className="rounded-2xl bg-mist px-6 py-16 text-center sm:px-16">
          <h2 className="font-display text-3xl text-ink">Share this Legacy</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] text-body">Generate a prestigious digital yearbook card to share {first}’s profile with family, friends, and the alumni network.</p>
          <Tilt className="mx-auto mt-10 max-w-[440px]" rest={-1.5}>
            <Link to={`/card/${slug}`} className="block rounded-md bg-white p-3 pb-6 text-left shadow-lift">
              <Picture name="share-card-preview" alt="Preview of the shareable yearbook card" className="aspect-[400/225] rounded" />
              <p className="mt-4 px-1 font-display text-lg text-navy">{p.name}</p>
              <p className="px-1 text-xs text-body">Official Archive Entry • Class of {p.year}</p>
            </Link>
          </Tilt>
          <div className="mx-auto mt-10 flex max-w-[500px] items-center justify-between gap-3 rounded-full bg-white py-2 pr-2 pl-5 shadow-xs">
            <span className="truncate text-sm text-body">{url}</span>
            <CopyButton text={`https://${url}`} className="h-9 shrink-0 rounded-full px-4 text-sm font-semibold text-ink transition-colors hover:bg-mist">
              Copy Link
            </CopyButton>
          </div>
        </Reveal>
      </section>

      <RememberMeModal open={nudge} onClose={() => setNudge(false)} firstName={first} />
    </div>
  )
}
