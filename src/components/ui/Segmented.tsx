import { motion } from 'framer-motion'
import { useId } from 'react'
import { cn } from '../../lib/cn'
import { springSnappy } from '../../lib/motion'

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: readonly T[]; onChange: (v: T) => void; label: string }) {
  const id = useId()
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full bg-mist p-1 ring-1 ring-outline/30 ring-inset">
      {options.map((o) => (
        <button
          key={o}
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          className={cn('relative rounded-full px-5 py-2 text-sm font-medium transition-colors', o === value ? 'text-white' : 'text-body hover:text-ink')}
        >
          {o === value && <motion.span layoutId={id} transition={springSnappy} className="absolute inset-0 rounded-full bg-brand shadow-brand" />}
          <span className="relative">{o}</span>
        </button>
      ))}
    </div>
  )
}
