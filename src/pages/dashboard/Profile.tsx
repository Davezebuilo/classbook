import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Compass, Heart, ImagePlus, Quote, Save, Sparkles } from 'lucide-react'
import { Picture } from '../../components/ui/Picture'
import { Button } from '../../components/ui/Button'
import { Input, Select, Textarea } from '../../components/ui/Field'
import { Reveal } from '../../components/motion/Reveal'
import { Tilt } from '../../components/motion/Tilt'
import { useToast } from '../../components/ui/Toast'

const start = { name: 'Chinedu Okafor', nickname: '', year: '2024', faculty: 'Faculty of Humanities', quote: '"The future belongs to those who believe in the beauty of their dreams."', likely: '', headed: '', social: '', dedication: '' }
type F = typeof start

function Panel({ icon: Icon, title, children, className }: { icon: typeof Quote; title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl bg-mist/80 p-4 sm:p-6 ${className ?? ''}`}>
      <h2 className="flex items-center gap-2 font-display text-xl text-ink"><Icon className="size-4.5 text-brand" /> {title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  )
}

export default function DashboardProfile() {
  const toast = useToast()
  const [f, setF] = useState<F>(start)
  const [saved, setSaved] = useState<F>(start)
  const [saving, setSaving] = useState(false)
  const [memory, setMemory] = useState<string | null>(null)
  const memInput = useRef<HTMLInputElement>(null)
  const dirty = JSON.stringify(f) !== JSON.stringify(saved)
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF((s) => ({ ...s, [k]: e.target.value }))
  const quote = f.quote.replace(/^"|"$/g, '')

  return (
    <div className="mx-auto max-w-[1040px]">
      <Reveal>
        <h1 className="font-display text-4xl text-ink">
          Curate Your <span className="text-brand">Legacy</span>
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-6 text-body">Every field here contributes to your permanent entry in the Digital Yearbook. Take a moment to reflect on your journey.</p>
      </Reveal>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-[108px]">
        <div className="space-y-6">
          <Reveal className="grid gap-6 rounded-xl bg-mist/80 p-6 sm:grid-cols-[160px_1fr]">
            <div className="text-center">
              <div className="group relative overflow-hidden rounded-xl">
                <Picture name="chinedu-portrait" alt="Your portrait" className="aspect-square" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center bg-ink/50 text-xs font-semibold tracking-wider text-white uppercase opacity-0 transition-opacity group-hover:opacity-100">Replace</span>
              </div>
              <button className="mt-4 text-xs font-semibold tracking-[0.12em] text-brand uppercase hover:underline">Change Photo</button>
            </div>
            <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2 [&_label]:text-[11px] [&_label]:font-semibold [&_label]:tracking-[0.1em] [&_label]:uppercase">
              <Input label="Full Name" value={f.name} onChange={set('name')} />
              <Input label="Nickname" placeholder="e.g. Jules" value={f.nickname} onChange={set('nickname')} />
              <Select label="Graduating Year" value={f.year} onChange={set('year')}>
                {['2025', '2024', '2023', '2022'].map((y) => <option key={y}>{y}</option>)}
              </Select>
              <Input label="Faculty/Dept" value={f.faculty} onChange={set('faculty')} />
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal><Panel icon={Quote} title="Senior Quote"><Textarea label="Senior quote" className="[&_label]:sr-only" value={f.quote} onChange={set('quote')} max={160} /></Panel></Reveal>
            <Reveal delay={0.05}><Panel icon={Award} title="Superlative"><Input label="Most likely to..." className="[&_label]:text-[11px] [&_label]:font-semibold [&_label]:tracking-[0.1em] [&_label]:uppercase" placeholder="e.g. Become a CEO" value={f.likely} onChange={set('likely')} max={80} /></Panel></Reveal>
          </div>
          <Reveal>
            <Panel icon={Compass} title="Post-Graduation Path">
              <div className="grid gap-4 sm:grid-cols-2 [&_label]:text-[11px] [&_label]:font-semibold [&_label]:tracking-[0.1em] [&_label]:uppercase">
                <Input label="Where I'm headed" placeholder="City, Job, or Further Study" value={f.headed} onChange={set('headed')} />
                <Input label="Digital presence (social link)" type="url" placeholder="LinkedIn or Portfolio URL" value={f.social} onChange={set('social')} />
              </div>
            </Panel>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal><Panel icon={Heart} title="Dedication"><Textarea label="Dedication" className="[&_label]:sr-only" placeholder="Dedicated to..." value={f.dedication} onChange={set('dedication')} max={200} /></Panel></Reveal>
            <Reveal delay={0.05}>
              <input ref={memInput} type="file" accept="image/*" className="sr-only" aria-label="Add a memory photo" onChange={(e) => { const x = e.target.files?.[0]; if (x) setMemory(URL.createObjectURL(x)) }} />
              <button onClick={() => memInput.current?.click()} className="group grid h-full min-h-[170px] w-full place-items-center overflow-hidden rounded-xl border-2 border-dashed border-outline/40 bg-mist/60 text-center transition-colors hover:border-brand/50 hover:bg-brand-soft/40">
                {memory ? (
                  <img src={memory} alt="Memory photo" className="size-full object-cover" />
                ) : (
                  <span>
                    <ImagePlus className="mx-auto size-6 text-faint transition-[transform,color] duration-300 group-hover:-translate-y-1 group-hover:text-brand" />
                    <span className="mt-2 block text-sm text-ink">Add a Memory<br />Photo</span>
                    <span className="mt-2 block text-[10px] tracking-[0.1em] text-faint uppercase">Optional gallery slot</span>
                  </span>
                )}
              </button>
            </Reveal>
          </div>

          <div className="flex items-center justify-end gap-6 pt-6">
            <AnimatePresence>
              {dirty && (
                <motion.span initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mr-auto flex items-center gap-2 text-xs text-gold">
                  <span className="size-1.5 rounded-full bg-gold" /> Unsaved changes
                </motion.span>
              )}
            </AnimatePresence>
            <Button variant="danger" disabled={!dirty} onClick={() => setF(saved)} className="font-semibold">Discard Changes</Button>
            <Button icon={<Save className="size-4" />} loading={saving} disabled={!dirty} onClick={() => { setSaving(true); setTimeout(() => { setSaved(f); setSaving(false); toast('Saved to your yearbook entry') }, 800) }} className="px-8 shadow-brand">
              Save Changes
            </Button>
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <p className="flex items-center justify-between text-[11px] font-semibold tracking-[0.12em] text-body uppercase">
            Yearbook Preview
            <span className="flex items-center gap-1.5 text-[10px] text-brand"><span className="size-1.5 animate-pulse rounded-full bg-brand" /> Live render</span>
          </p>
          <Tilt max={5}>
            <div className="bg-[#eceeef] p-2.5" style={{ backgroundImage: 'url(/images/paper-texture-1x.webp)' }}>
              <div className="bg-[#fbfaf6] px-5 pt-5 pb-4 text-center shadow-card">
                <Picture name="chinedu-portrait" alt="" className="aspect-[189/237] w-full" />
                <motion.h3 key={f.name} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="mt-6 font-display text-2xl text-ink">{f.name || 'Your Name'}</motion.h3>
                <p className="mt-1 text-[10px] tracking-[0.2em] text-brand uppercase">Class of {f.year}</p>
                <span className="mx-auto my-5 block h-px w-12 bg-line" />
                <p className="min-h-[4.5em] font-serif text-sm leading-6 text-body italic">“{quote}”</p>
                <div className="mt-6 flex justify-between border-t border-line pt-3 text-left text-[9px] tracking-[0.1em] text-faint uppercase">
                  <span>Faculty<strong className="block text-[11px] font-semibold tracking-normal text-ink normal-case">{f.faculty.replace(/^Faculty of /, '') || '—'}</strong></span>
                  <span className="text-right">Superlative<strong className="block text-[11px] font-semibold tracking-normal text-ink normal-case">{f.likely || 'N/A'}</strong></span>
                </div>
              </div>
            </div>
          </Tilt>
          <div className="rounded-xl bg-ink p-5 text-white">
            <p className="flex items-center gap-2 font-display text-lg"><Sparkles className="size-5 text-[#7c93ff]" /> Curator’s Tip</p>
            <p className="mt-3 text-sm leading-6 text-white/80">Professional portraits with soft, natural lighting tend to look best in the final printed volume. Avoid filters or heavy cropping for the highest fidelity.</p>
            <a href="#" onClick={(e) => e.preventDefault()} className="mt-3 inline-block text-xs font-semibold tracking-[0.12em] text-[#7c93ff] uppercase hover:text-white">View guidelines</a>
          </div>
        </aside>
      </div>
    </div>
  )
}
