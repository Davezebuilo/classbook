import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Field'
import { Button } from '../../components/ui/Button'

export function RememberMeModal({ open, onClose, firstName }: { open: boolean; onClose: () => void; firstName: string }) {
  const [name, setName] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')

  const close = () => {
    onClose()
    setTimeout(() => { setState('idle'); setName(''); setError('') }, 300)
  }
  const send = (e: FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2) return setError('So they know who’s remembering them')
    setState('sending')
    setTimeout(() => setState('sent'), 900)
  }

  return (
    <Modal open={open} onClose={close} label="Send a nudge">
      <AnimatePresence mode="wait" initial={false}>
        {state !== 'sent' ? (
          <motion.form key="f" onSubmit={send} exit={{ opacity: 0, scale: 0.96 }} className="text-center">
            <motion.span aria-hidden className="inline-block origin-[70%_80%] text-4xl" animate={{ rotate: [0, 18, -8, 18, -4, 10, 0] }} transition={{ duration: 1.4, delay: 0.25, repeat: Infinity, repeatDelay: 2.5 }}>
              👋
            </motion.span>
            <h2 className="mt-3 text-2xl font-bold text-ink">Send a Nudge</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Let {firstName} know you remember them.
              <br />
              They'll get a notification with your name.
            </p>
            <Input label="Your Name" placeholder="Enter your full name" value={name} onChange={(e) => { setName(e.target.value); setError('') }} error={error} className="mt-4 text-left" />
            <Button type="submit" className="mt-4" loading={state === 'sending'}>
              Send “Remember Me?”
            </Button>
            <button type="button" onClick={close} className="mx-auto mt-3 block text-sm text-body hover:text-ink">
              Cancel
            </button>
          </motion.form>
        ) : (
          <motion.div key="s" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-4 text-center">
            <motion.span aria-hidden initial={{ y: 20, scale: 0.4 }} animate={{ y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 12 }} className="inline-block text-5xl">
              💌
            </motion.span>
            <h2 className="mt-4 text-2xl font-bold text-ink">Nudge sent</h2>
            <p className="mt-2 text-sm text-muted">{firstName} will see that {name.split(' ')[0]} remembers them.</p>
            <Button variant="soft" className="mt-6" onClick={close}>
              Done
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  )
}
