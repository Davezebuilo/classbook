import { useState } from 'react'
import { useNavigate } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowLeft, BadgeCheck, CloudCheck, Landmark, Lock, Smartphone, CreditCard } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/motion/Reveal'
import { cn } from '../lib/cn'
import { springSnappy } from '../lib/motion'

const methods = [
  { id: 'card', label: 'Pay with Card', icon: CreditCard, note: 'Visa, Mastercard, Verve' },
  { id: 'transfer', label: 'Bank Transfer', icon: Landmark, note: 'Instant confirmation' },
  { id: 'ussd', label: 'USSD', icon: Smartphone, note: 'No internet needed' },
] as const

export default function Payment() {
  const navigate = useNavigate()
  const [method, setMethod] = useState<(typeof methods)[number]['id']>('card')
  const [paying, setPaying] = useState(false)

  return (
    <div className="bg-canvas px-4 py-10 sm:py-16">
      <div className="mx-auto grid max-w-[760px] gap-6 md:grid-cols-[460px_1fr]">
        <Reveal className="rounded-[20px] border border-line bg-white p-7 shadow-card sm:p-9">
          <h1 className="text-[26px] font-bold text-ink">Complete Payment</h1>
          <p className="mt-4 text-sm text-muted">One-time fee to publish your yearbook profile.</p>
          <div className="mt-5 flex items-center justify-between rounded-lg bg-mist/70 px-5 py-4">
            <span className="text-[13px] text-ink">Yearbook Profile</span>
            <span className="font-stat text-2xl font-semibold text-brand">₦500</span>
          </div>
          <p className="mt-4 flex items-center gap-3 rounded-lg bg-[#eef4ff] px-4 py-3 text-[13px] text-[#006bd4]">
            <span className="grid size-6 place-items-center rounded bg-[#006bd4] text-white"><Lock className="size-3.5" /></span>
            Secured by Paystack
          </p>

          <fieldset className="mt-6">
            <legend className="mb-3 text-[13px] font-medium text-body">Choose payment method</legend>
            <div role="radiogroup" className="space-y-3">
              {methods.map(({ id, label, icon: Icon, note }) => {
                const active = method === id
                return (
                  <motion.button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => setMethod(id)}
                    className={cn('relative flex h-[52px] w-full items-center gap-3 rounded-lg border px-4 text-left text-sm transition-colors', active ? 'border-transparent text-ink' : 'border-line text-body hover:border-outline hover:bg-canvas')}
                  >
                    {active && <motion.span layoutId="pay-ring" transition={springSnappy} className="absolute inset-0 rounded-lg border-2 border-brand bg-brand-soft/30" />}
                    <span className={cn('relative grid size-4 place-items-center rounded-full border-2 transition-colors', active ? 'border-brand' : 'border-line')}>
                      <motion.span animate={{ scale: active ? 1 : 0 }} transition={springSnappy} className="size-1.5 rounded-full bg-brand" />
                    </span>
                    <span className="relative flex-1 font-medium">{label}</span>
                    <motion.span animate={{ opacity: active ? 1 : 0, x: active ? 0 : 6 }} className="relative hidden text-xs text-muted sm:block">{note}</motion.span>
                    <Icon className={cn('relative size-4.5 transition-colors', active ? 'text-brand' : 'text-faint')} />
                  </motion.button>
                )
              })}
            </div>
          </fieldset>

          <Button className="mt-6 w-full" loading={paying} onClick={() => { setPaying(true); setTimeout(() => navigate('/payment/success'), 1400) }}>
            Pay ₦500
          </Button>
          <p className="mt-4 text-center text-xs text-faint">Payment is one-time and non-refundable.</p>
        </Reveal>

        <div className="flex flex-col gap-6">
          <button onClick={() => navigate(-1)} className="group mt-4 inline-flex w-fit items-center gap-2 text-sm text-ink">
            <ArrowLeft className="size-4.5 transition-transform group-hover:-translate-x-1" /> Back
          </button>
          <Reveal delay={0.1} className="relative overflow-hidden rounded-[10px] bg-white p-8 shadow-xs">
            <span aria-hidden className="absolute -top-10 -right-10 size-[100px] rounded-full bg-brand-soft" />
            <h2 className="relative font-serif text-[28px] leading-tight font-bold text-ink">Secure Your Legacy.</h2>
            <p className="mt-4 text-sm leading-6 text-body">“One-time fee for a lifetime of memories.”</p>
            <ul className="mt-5 space-y-4 text-xs text-body">
              <li className="flex gap-3"><BadgeCheck className="size-5 shrink-0 text-brand" /> Verified University Alumni Status</li>
              <li className="flex gap-3"><CloudCheck className="size-5 shrink-0 text-brand" /> Unlimited High-Res Photo Storage</li>
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="overflow-hidden rounded-[10px]">
            <Picture name="library-hall" alt="A grand university library hall" className="aspect-[273/192] w-full" imgClassName="animate-[kenburns_18s_ease-in-out_infinite_alternate]" />
          </Reveal>
        </div>
      </div>
    </div>
  )
}
