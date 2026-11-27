import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Eye, EyeOff } from 'lucide-react'
import { cn } from '../../lib/cn'

const control =
  'w-full rounded-lg border border-line bg-white px-3.5 text-sm text-ink placeholder:text-faint outline-none transition-[border-color,box-shadow,background-color] duration-200 hover:border-outline focus:border-brand focus:shadow-[0_0_0_4px_rgb(61_92_252/0.12)] aria-[invalid=true]:border-danger aria-[invalid=true]:shadow-[0_0_0_4px_rgb(211_27_27/0.08)]'

type Shell = { label: string; error?: string; hint?: ReactNode; max?: number; length?: number; className?: string; tone?: 'light' | 'muted' }

function FieldShell({ label, error, hint, max, length = 0, className, id, children }: Shell & { id: string; children: ReactNode }) {
  const ratio = max ? length / max : 0
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[13px] font-medium text-body">
          {label}
        </label>
        {max !== undefined && (
          // Counter only appears once you're typing, and warms up as you approach the limit.
          <span
            aria-live="polite"
            className={cn(
              'font-public text-[11px] tabular-nums transition-[opacity,color] duration-300',
              length === 0 ? 'opacity-0' : 'opacity-100',
              ratio >= 1 ? 'text-danger' : ratio > 0.85 ? 'text-gold' : 'text-faint',
            )}
          >
            {length}/{max}
          </span>
        )}
      </div>
      {children}
      <AnimatePresence initial={false} mode="popLayout">
        {error ? (
          <motion.p
            key="err"
            id={`${id}-err`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-danger"
          >
            {error}
          </motion.p>
        ) : hint ? (
          <motion.p key="hint" className="text-xs text-faint">
            {hint}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

type InputProps = Shell & InputHTMLAttributes<HTMLInputElement>

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ label, error, hint, max, className, tone, type, ...rest }, ref) {
  const id = useId()
  const [reveal, setReveal] = useState(false)
  const isPassword = type === 'password'
  const length = typeof rest.value === 'string' ? rest.value.length : 0
  return (
    <FieldShell {...{ label, error, hint, max, length, className, id }}>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={isPassword && reveal ? 'text' : type}
          maxLength={max}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={cn(control, 'h-11', tone === 'muted' && 'border-transparent bg-mist', isPassword && 'pr-11')}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setReveal((r) => !r)}
            aria-label={reveal ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center text-faint transition-colors hover:text-ink"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={String(reveal)} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.15 }}>
                {reveal ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </motion.span>
            </AnimatePresence>
          </button>
        )}
      </div>
    </FieldShell>
  )
})

export function Textarea({ label, error, hint, max, className, tone, ...rest }: Shell & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  const length = typeof rest.value === 'string' ? rest.value.length : 0
  return (
    <FieldShell {...{ label, error, hint, max, length, className, id }}>
      <textarea
        id={id}
        maxLength={max}
        aria-invalid={!!error}
        className={cn(control, 'min-h-[96px] resize-none py-3 [field-sizing:content]', tone === 'muted' && 'border-transparent bg-mist')}
        {...rest}
      />
    </FieldShell>
  )
}

export function Select({ label, error, hint, className, children, tone, ...rest }: Shell & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <FieldShell {...{ label, error, hint, className, id }}>
      <div className="group/sel relative">
        <select id={id} aria-invalid={!!error} className={cn(control, 'h-11 appearance-none pr-10', tone === 'muted' && 'border-transparent bg-mist', !rest.value && 'text-faint')} {...rest}>
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted transition-transform duration-300 group-focus-within/sel:rotate-180" />
      </div>
    </FieldShell>
  )
}

export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
