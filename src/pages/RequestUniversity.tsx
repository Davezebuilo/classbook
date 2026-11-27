import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MailCheck } from 'lucide-react'
import { Input, emailOk } from '../components/ui/Field'
import { Button } from '../components/ui/Button'
import { ease } from '../lib/motion'

export default function RequestUniversity() {
  const [f, setF] = useState({ uni: '', location: '', email: '', name: '' })
  const [touched, setTouched] = useState(false)
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((s) => ({ ...s, [k]: e.target.value }))
  const errors = { uni: f.uni.trim().length < 3 ? 'Which university should we contact?' : '', email: !emailOk(f.email) ? 'We’ll email you when it’s live' : '' }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (Object.values(errors).some(Boolean)) return
    setState('loading')
    setTimeout(() => setState('done'), 1000)
  }

  return (
    <div className="bg-canvas px-4 py-10 sm:py-16">
      <motion.div layout transition={{ duration: 0.5, ease }} className="mx-auto w-full max-w-[478px] overflow-hidden rounded-[20px] border border-line bg-white p-7 shadow-card sm:p-10">
        <AnimatePresence mode="wait">
          {state !== 'done' ? (
            <motion.div key="form" exit={{ opacity: 0, y: -10 }}>
              <h1 className="font-display text-[26px] text-ink">University Not Found?</h1>
              <p className="mt-4 text-[13px] leading-5 text-muted">Submit a request and we'll reach out to your university to get them on ClassBook.</p>
              <form onSubmit={submit} noValidate className="mt-5 space-y-4">
                <Input label="University Name" placeholder="e.g. Nnamdi Azikiwe University" value={f.uni} onChange={set('uni')} error={touched ? errors.uni : ''} />
                <Input label="University Location (City, State)" placeholder="Awka, Anambra" value={f.location} onChange={set('location')} />
                <Input label="Your Email" type="email" placeholder="you@email.com" value={f.email} onChange={set('email')} error={touched ? errors.email : ''} />
                <Input label="Your Name" placeholder="Your full name" value={f.name} onChange={set('name')} />
                <Button type="submit" className="mt-4 w-full" loading={state === 'loading'}>
                  Submit Request
                </Button>
              </form>
            </motion.div>
          ) : (
            <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-6 text-center">
              <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.1 }} className="mx-auto grid size-16 place-items-center rounded-full bg-brand-soft text-brand">
                <MailCheck className="size-7" />
              </motion.span>
              <h1 className="mt-6 font-display text-[26px] text-ink">Request received</h1>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-muted">
                We’ll reach out to <strong className="text-ink">{f.uni}</strong> and email <strong className="text-ink">{f.email}</strong> the moment their yearbook opens.
              </p>
              <Button to="/" variant="soft" className="mt-8">Back to home</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
