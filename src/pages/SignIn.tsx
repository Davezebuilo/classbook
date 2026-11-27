import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { motion, useAnimationControls } from 'framer-motion'
import { AuthHeading, AuthLayout, AuthSwitch } from '../components/layout/AuthLayout'
import { Input, emailOk } from '../components/ui/Field'
import { Button } from '../components/ui/Button'
import { useToast } from '../components/ui/Toast'

export default function SignIn() {
  const navigate = useNavigate()
  const toast = useToast()
  const shake = useAnimationControls()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const errors = { email: !emailOk(email) ? 'Enter a valid email address' : '', password: password.length < 8 ? 'Password must be at least 8 characters' : '' }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (errors.email || errors.password) {
      // A small "no" headshake instead of a wall of red.
      shake.start({ x: [0, -8, 7, -5, 3, 0], transition: { duration: 0.4 } })
      return
    }
    setLoading(true)
    setTimeout(() => navigate('/dashboard'), 900)
  }

  return (
    <AuthLayout title="Find your" accent="classmates." copy="It’s been a while and you’re looking for that one classmate. Check your classbook">
      <AuthHeading title="Welcome Back" sub="Sign in to manage your yearbook profile." />
      <motion.form animate={shake} onSubmit={submit} noValidate className="space-y-4">
        <Input label="Email Address" type="email" autoComplete="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} error={touched ? errors.email : ''} />
        <Input label="Password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} error={touched ? errors.password : ''} />
        <div className="text-right">
          <button type="button" onClick={() => toast('Reset link sent — check your inbox')} className="text-xs text-brand underline-offset-4 hover:underline">
            Forgot password?
          </button>
        </div>
        <Button type="submit" className="w-full" loading={loading}>
          Sign In
        </Button>
      </motion.form>
      <AuthSwitch text="Don't have an account?" cta="Join ClassBook" to="/signup" />
    </AuthLayout>
  )
}
