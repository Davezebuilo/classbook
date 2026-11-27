import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { useCopy } from '../../lib/useCopy'
import { cn } from '../../lib/cn'

/** Any trigger that copies: swaps its content for a check + "Copied" in place, no toast needed. */
export function CopyButton({ text, children, className, label = 'Copy link' }: { text: string; children: ReactNode; className?: string; label?: string }) {
  const [copied, copy] = useCopy()
  return (
    <button type="button" aria-label={label} onClick={() => copy(text)} className={cn('relative inline-flex items-center justify-center', className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={String(copied)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }} className="inline-flex items-center gap-1.5">
          {copied ? (<><Check className="size-4" /><span className="sr-only">Copied</span></>) : children}
        </motion.span>
      </AnimatePresence>
      <span aria-live="polite" className="sr-only">{copied ? 'Link copied' : ''}</span>
    </button>
  )
}
