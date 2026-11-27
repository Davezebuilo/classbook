import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { motion, useAnimationControls } from 'framer-motion'
import { BadgeCheck, Scale, ShieldCheck } from 'lucide-react'
import { AuthHeading, AuthLayout } from '../components/layout/AuthLayout'
import { Input, emailOk } from '../components/ui/Field'
import { Button } from '../components/ui/Button'
import { Dropzone } from '../components/ui/Dropzone'
import { useToast } from '../components/ui/Toast'

function Registry() {
  return (
    <div className="relative mx-auto max-w-[360px] lg:mx-0">
      <div aria-hidden className="absolute -top-16 right-[-40px] size-48 rounded-full border border-white/5 bg-white/[0.04]" />
      <p className="flex items-center gap-3 font-display text-xl">
        <span className="grid size-10 place-items-center rounded-full bg-brand-soft text-brand">
          <BadgeCheck className="size-6" />
        </span>
        Official Registry
      </p>
      <p className="mt-4 text-[15px] leading-6 text-[#708ab5]">
        ClassBook is the <strong className="font-medium text-white">exclusive digital archive partner</strong> for Nigerian graduating classes. Our platform ensures that every graduate’s record is preserved with institutional integrity and permanent availability.
      </p>
      <div className="mt-6 flex justify-between border-t border-white/10 pt-5 text-xs">
        <span className="flex items-center gap-2"><ShieldCheck className="size-3.5 text-[#7c93ff]" /> Tier 4 Data Security</span>
        <span className="flex items-center gap-2"><Scale className="size-3.5 text-[#7c93ff]" /> Legally Compliant</span>
      </div>
    </div>
  )
}

export default function RegisterUniversity() {
  const navigate = useNavigate()
  const toast = useToast()
  const shake = useAnimationControls()
  const [f, setF] = useState({ name: '', country: 'Nigeria', website: '', email: '', password: '' })
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((s) => ({ ...s, [k]: e.target.value }))
  const errors = {
    name: f.name.trim().length < 3 ? 'Enter the institution’s full name' : '',
    website: f.website && !/^https?:\/\/.+\..+/.test(f.website) ? 'Include https://' : '',
    email: !emailOk(f.email) ? 'Use an official admin email' : '',
    password: f.password.length < 10 ? 'Use at least 10 characters for admin accounts' : '',
  }
  const err = (k: keyof typeof errors) => (touched ? errors[k] : '')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (Object.values(errors).some(Boolean)) return void shake.start({ x: [0, -8, 7, -5, 3, 0], transition: { duration: 0.4 } })
    setLoading(true)
    setTimeout(() => { toast(`${f.name} submitted for verification`); navigate('/browse') }, 1100)
  }

  return (
    <AuthLayout title="Create your school’s" accent="Profile." copy="Create a permanent digital yearbook profile for your graduating class. Find classmates. Be remembered." footer={<Registry />}>
      <AuthHeading title="Register Your University" sub="Set up your institution's digital yearbook on ClassBook." />
      <motion.form animate={shake} onSubmit={submit} noValidate className="space-y-3.5">
        <Input label="Institution Name" placeholder="e.g. University of Lagos" value={f.name} onChange={set('name')} error={err('name')} />
        <Input label="Country" placeholder="Nigeria" value={f.country} onChange={set('country')} />
        <Input label="Official Website" type="url" placeholder="https://unilag.edu.ng" value={f.website} onChange={set('website')} error={err('website')} />
        <Input label="Contact Email" type="email" placeholder="admin@unilag.edu.ng" value={f.email} onChange={set('email')} error={err('email')} />
        <Input label="Password" type="password" autoComplete="new-password" placeholder="Create a secure password" value={f.password} onChange={set('password')} error={err('password')} />
        <Dropzone label="Upload University Logo" hint="PNG or JPG, max 2MB" />
        <Button type="submit" className="mt-3 w-full" loading={loading}>
          Register University
        </Button>
      </motion.form>
    </AuthLayout>
  )
}
