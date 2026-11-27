import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { AuthHeading, AuthLayout, AuthSwitch } from '../components/layout/AuthLayout'
import { Input, Select, emailOk } from '../components/ui/Field'
import { Button } from '../components/ui/Button'
import { CountUp } from '../components/motion/CountUp'
import { faculties, universities } from '../data/people'
import { cn } from '../lib/cn'

const stats = [
  { to: 120, suffix: '+', label: 'Universities' },
  { to: 45000, suffix: '+', label: 'Students' },
  { to: 8, suffix: '', label: 'Countries' },
]

/** The school picker is the first decision, so it's the loudest control on the card. */
function SchoolPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="flex h-[38px] w-full items-center gap-2.5 rounded-lg bg-brand-soft px-2.5 text-left text-sm font-semibold text-ink transition-shadow hover:shadow-[0_0_0_4px_rgb(61_92_252/0.1)]"
      >
        <span className="size-4.5 rounded bg-brand" />
        <span className="flex-1 truncate">{value || 'Choose your school'}</span>
        <ChevronDown className={cn('size-5 transition-transform duration-300', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-x-0 top-full z-20 mt-1.5 max-h-64 origin-top overflow-auto rounded-xl border border-line bg-white p-1.5 shadow-lift"
          >
            {universities.map((u) => (
              <li key={u} role="option" aria-selected={u === value}>
                <button type="button" onClick={() => { onChange(u); setOpen(false) }} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-ink hover:bg-mist">
                  {u}
                  {u === value && <Check className="size-4 text-brand" />}
                </button>
              </li>
            ))}
            <li className="mt-1 border-t border-line pt-1">
              <Link to="/request-university" className="block rounded-lg px-3 py-2 text-sm font-medium text-brand hover:bg-brand-soft">
                My school isn’t listed →
              </Link>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function SignUp() {
  const navigate = useNavigate()
  const shake = useAnimationControls()
  const [f, setF] = useState({ school: '', name: '', email: '', password: '', year: '2025', faculty: '' })
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }))
  const errors = {
    name: f.name.trim().split(/\s+/).length < 2 ? 'Use your full name as it should appear in the yearbook' : '',
    email: !emailOk(f.email) ? 'Enter a valid email address' : '',
    password: f.password.length < 8 ? 'At least 8 characters' : '',
    faculty: !f.faculty ? 'Pick your faculty' : '',
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (Object.values(errors).some(Boolean)) return void shake.start({ x: [0, -8, 7, -5, 3, 0], transition: { duration: 0.4 } })
    setLoading(true)
    setTimeout(() => navigate('/payment'), 900)
  }
  const err = (k: keyof typeof errors) => (touched ? errors[k] : '')

  return (
    <AuthLayout
      title="Stay connected,"
      accent="Forever."
      copy="Create a permanent digital yearbook profile for your graduating class. Find classmates. Be remembered."
      footer={
        <dl className="mx-auto grid max-w-sm grid-cols-3 gap-4 text-center">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-haze">{s.label}</dt>
              <dd className="font-stat text-[28px] font-semibold">
                <CountUp to={s.to} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      }
    >
      <AuthHeading title="Join ClassBook" sub="Create your yearbook profile and reconnect with classmates." />
      <motion.form animate={shake} onSubmit={submit} noValidate className="space-y-4">
        <SchoolPicker value={f.school} onChange={set('school')} />
        <Input label="Full Name" autoComplete="name" placeholder="Your full name" value={f.name} onChange={(e) => set('name')(e.target.value)} error={err('name')} />
        <Input label="Email Address" type="email" autoComplete="email" placeholder="you@email.com" value={f.email} onChange={(e) => set('email')(e.target.value)} error={err('email')} />
        <div className="grid grid-cols-[1fr_106px] gap-3">
          <Input label="Password" type="password" autoComplete="new-password" placeholder="Min 8 characters" value={f.password} onChange={(e) => set('password')(e.target.value)} error={err('password')} />
          <Input label="Graduating Year" inputMode="numeric" maxLength={4} placeholder="2025" value={f.year} onChange={(e) => set('year')(e.target.value.replace(/\D/g, ''))} />
        </div>
        <Select label="Faculty" value={f.faculty} onChange={(e) => set('faculty')(e.target.value)} error={err('faculty')}>
          <option value="" disabled>Select your faculty</option>
          {faculties.map((x) => <option key={x}>{x}</option>)}
        </Select>
        <Button type="submit" className="mt-2 w-full" loading={loading}>
          Continue to Payment — ₦500
        </Button>
      </motion.form>
      <AuthSwitch text="Already have an account?" cta="Sign in" to="/signin" />
    </AuthLayout>
  )
}
