import { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { UserRound } from 'lucide-react'
import { Input, Textarea } from '../components/ui/Field'
import { Button } from '../components/ui/Button'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/motion/Reveal'
import { useToast } from '../components/ui/Toast'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { springSoft } from '../lib/motion'
import { cn } from '../lib/cn'

const initial = {
  name: 'Chinedu Okafor', year: '2025', faculty: 'Engineering', department: 'Electrical Engineering',
  nickname: '', quote: 'Life begins at the end of your comfort zone.', likely: 'Most likely to start a tech company', headed: 'Lagos → Fintech',
  memory: '', shoutouts: '', instagram: '', linkedin: '', x: '', phone: '',
}
type Form = typeof initial

const tracked: (keyof Form)[] = ['name', 'year', 'faculty', 'department', 'nickname', 'quote', 'likely', 'headed', 'memory', 'shoutouts', 'instagram', 'linkedin']

function Section({ children }: { children: string }) {
  return <p className="pt-2 text-[13px] font-medium text-brand">{children}</p>
}

/** The live card on the right. Text updates in place; chips pop in/out; the photo cross-fades. */
function Preview({ f, photo, completeness }: { f: Form; photo: string | null; completeness: number }) {
  const chips = [f.likely, f.headed].filter(Boolean)
  return (
    <div className="rounded-2xl border border-line bg-white p-8 shadow-xs">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-muted">Live Preview</p>
        <p className="flex items-center gap-2 text-xs text-muted">
          <span className="relative h-1.5 w-20 overflow-hidden rounded-full bg-mist">
            <motion.span className="absolute inset-y-0 left-0 rounded-full bg-brand" animate={{ width: `${completeness}%` }} transition={springSoft} />
          </span>
          <span className="tabular-nums">{completeness}%</span>
        </p>
      </div>
      <motion.div layout className="mt-4 rounded-xl bg-mist/60 px-6 py-7 text-center">
        <div className="relative mx-auto size-[86px] overflow-hidden rounded-full bg-line">
          <AnimatePresence mode="popLayout">
            {photo ? (
              <motion.img key={photo} src={photo} alt="" initial={{ opacity: 0, scale: 1.2 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="size-full object-cover" />
            ) : (
              <motion.span key="none" className="grid size-full place-items-center text-faint" exit={{ opacity: 0 }}>
                <UserRound className="size-8" />
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <h3 className="mt-4 font-display text-xl text-ink">
          {f.name || 'Your Name'}
          {f.nickname && <span className="text-muted"> “{f.nickname}”</span>}
        </h3>
        <p className="mt-2 text-xs text-body">University of Lagos · Class of {f.year || '—'}</p>
        <p className="mt-2 text-xs text-faint">Faculty of {f.faculty || '—'} · {f.department || '—'}</p>
        <AnimatePresence>
          {f.quote && (
            <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-2 text-[13px] text-ink">
              “{f.quote}”
            </motion.p>
          )}
        </AnimatePresence>
        <LayoutGroup>
          <motion.div layout className="mt-3 flex flex-wrap justify-center gap-2">
            <AnimatePresence mode="popLayout">
              {chips.map((c, i) => (
                <motion.span key={i} layout initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={springSoft} className="max-w-full truncate rounded-full bg-brand-soft px-3 py-1 text-[11px] font-medium text-brand">
                  {c}
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </motion.div>
    </div>
  )
}

/** Infinite, seamless marquee of classmates (GSAP), with soft edge fades and hover-to-slow. */
function Community() {
  const root = useRef<HTMLDivElement>(null)
  const people = ['spotlight-member-a', 'spotlight-member-b', 'spotlight-member-a', 'spotlight-member-b', 'spotlight-member-a', 'spotlight-member-b']
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const track = root.current!.querySelector('.track') as HTMLElement
      const tween = gsap.to(track, { xPercent: -50, duration: 24, ease: 'none', repeat: -1 })
      const slow = () => gsap.to(tween, { timeScale: 0.25, duration: 0.6 })
      const fast = () => gsap.to(tween, { timeScale: 1, duration: 0.6 })
      const el = root.current!
      el.addEventListener('pointerenter', slow)
      el.addEventListener('pointerleave', fast)
      return () => {
        el.removeEventListener('pointerenter', slow)
        el.removeEventListener('pointerleave', fast)
      }
    },
    { scope: root },
  )
  return (
    <div className="relative isolate overflow-hidden rounded-2xl bg-ink pt-14 pb-10 text-center text-white">
      <div aria-hidden className="absolute inset-0 -z-10 glow-navy" />
      <h3 className="font-display text-xl">
        The community is <em className="text-gradient text-4xl">growing</em>
      </h3>
      <div ref={root} className="mask-fade-x mt-14 overflow-hidden">
        <div className="track flex w-max gap-3">
          {[...people, ...people].map((p, i) => (
            <div key={i} className="w-[132px] shrink-0 overflow-hidden rounded-md bg-white text-left transition-transform duration-500 hover:-translate-y-1">
              <Picture name={p} alt="" className="aspect-[153/101]" />
              <div className="px-2.5 py-2">
                <p className="font-display text-[11px] text-navy">Nia Jallow</p>
                <p className="text-[8px] text-body">Uni Nairobi • Economics</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Button to="/signup" className="mt-10">Join ClassBook</Button>
    </div>
  )
}

export default function ProfileBuilder() {
  const navigate = useNavigate()
  const toast = useToast()
  const [f, setF] = useState<Form>(initial)
  const [photo, setPhoto] = useState<string | null>(null)
  const [publishing, setPublishing] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }))
  const completeness = Math.round(((tracked.filter((k) => f[k].trim()).length + (photo ? 1 : 0)) / (tracked.length + 1)) * 100)

  const publish = (e: FormEvent) => {
    e.preventDefault()
    setPublishing(true)
    setTimeout(() => {
      toast('Your profile is live 🎉')
      navigate('/u/unilag/2024/chinedu-okafor')
    }, 1200)
  }

  return (
    <div className="bg-canvas px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto grid max-w-[1180px] items-start gap-8 lg:grid-cols-[586px_1fr]">
        <Reveal className="rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-8">
          <form onSubmit={publish} className="space-y-5">
            <Section>Required Information</Section>
            <div>
              <h1 className="font-display text-2xl text-ink">Build Your Profile</h1>
              <p className="mt-4 text-sm text-body">This is how you'll be remembered. Make it count.</p>
            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-mist/60 p-5">
              <div className="grid size-[86px] shrink-0 place-items-center overflow-hidden rounded-full bg-line text-faint">
                {photo ? <img src={photo} alt="Your profile photo" className="size-full object-cover" /> : <UserRound className="size-9" />}
              </div>
              <div>
                <p className="text-sm font-medium text-ink">Profile Photo</p>
                <p className="mt-1 text-xs text-faint">Square, min 400×400px. JPG or PNG.</p>
                <input ref={file} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" aria-label="Choose profile photo" onChange={(e) => { const x = e.target.files?.[0]; if (x) setPhoto(URL.createObjectURL(x)) }} />
                <Button type="button" variant="soft" size="sm" className="mt-2.5" onClick={() => file.current?.click()}>
                  {photo ? 'Change Photo' : 'Choose File'}
                </Button>
              </div>
            </div>

            <Input label="Full Name" value={f.name} onChange={set('name')} placeholder="Chinedu Okafor" />
            <div className="grid gap-5 sm:grid-cols-[1fr_250px]">
              <Input label="Graduating Year" inputMode="numeric" maxLength={4} value={f.year} onChange={(e) => setF((s) => ({ ...s, year: e.target.value.replace(/\D/g, '') }))} placeholder="2025" />
              <Input label="Faculty" value={f.faculty} onChange={set('faculty')} placeholder="Engineering" />
            </div>
            <Input label="Department" value={f.department} onChange={set('department')} placeholder="Electrical Engineering" />

            <Section>Optional — Make It Personal</Section>
            <Input label="Nickname / Preferred Name" value={f.nickname} onChange={set('nickname')} placeholder="e.g. Chi-Chi" max={30} />
            <Input label="Personal Quote (160 chars)" value={f.quote} onChange={set('quote')} placeholder="“Life begins at the end of your comfort zone.”" max={160} />
            <Input label="Most Likely To… (80 chars)" value={f.likely} onChange={set('likely')} placeholder="Most likely to start a tech company" max={80} />
            <Input label="Where I’m Headed (120 chars)" value={f.headed} onChange={set('headed')} placeholder="Moving to Lagos for fintech" max={120} />
            <Textarea label="Favourite Campus Memory (300 chars)" value={f.memory} onChange={set('memory')} placeholder="That night we stayed up coding in the lab…" max={300} />
            <Input label="Shoutouts (up to 5 names, 200 chars)" value={f.shoutouts} onChange={set('shoutouts')} placeholder="@Emeka, @Ada — we did it!" max={200} />

            <Section>Social Links</Section>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="Instagram" value={f.instagram} onChange={set('instagram')} placeholder="@username" />
              <Input label="LinkedIn" value={f.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/..." />
              <Input label="X (Twitter)" value={f.x} onChange={set('x')} placeholder="@chinedu_ok" />
              <Input label="Phone" type="tel" value={f.phone} onChange={set('phone')} placeholder="+234 800 000 0000" />
            </div>

            <Button type="submit" size="lg" loading={publishing} className={cn('mt-4 w-full text-base')}>
              Publish My Profile
            </Button>
          </form>
        </Reveal>

        <div className="flex min-w-0 flex-col gap-8 lg:sticky lg:top-24">
          <Reveal delay={0.1}>
            <Preview f={f} photo={photo} completeness={completeness} />
          </Reveal>
          <Reveal delay={0.2}>
            <Community />
          </Reveal>
        </div>
      </div>
    </div>
  )
}
