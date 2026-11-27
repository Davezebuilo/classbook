import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { springSnappy } from '../../lib/motion'

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-300',
        checked ? 'justify-end bg-brand' : 'justify-start bg-mist ring-1 ring-outline/40 ring-inset',
      )}
    >
      <motion.span layout transition={springSnappy} whileTap={{ width: 24 }} className="block size-5 rounded-full bg-white shadow-xs" />
    </button>
  )
}
