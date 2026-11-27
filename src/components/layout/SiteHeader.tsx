import { useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import { cn } from '../../lib/cn'
import { ease, springSnappy } from '../../lib/motion'

const links = [
  { to: '/browse', label: 'Browse' },
  { to: '/signin', label: 'Sign In' },
]

export function SiteHeader() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Gets out of the way while reading down, returns the moment you scroll up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 240 && !open)
    setScrolled(y > 8)
  })

  return (
    <motion.header
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.35, ease }}
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled ? 'border-line/70 bg-white/80 backdrop-blur-xl' : 'border-transparent bg-white',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => cn('relative px-3 py-2 text-sm font-medium transition-colors', isActive ? 'text-ink' : 'text-muted hover:text-ink')}>
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <motion.span layoutId="nav-underline" transition={springSnappy} className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand" />}
                </>
              )}
            </NavLink>
          ))}
          <Button to="/register-university" variant="soft" size="sm" className="ml-3 h-10 px-6 text-base">
            University
          </Button>
          <Button to="/signup" size="sm" className="ml-4 h-10 px-5 text-base">
            Join Now
          </Button>
        </nav>
        <button className="grid size-10 place-items-center rounded-lg text-ink hover:bg-mist md:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            key={pathname}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden border-t border-line bg-white md:hidden"
            onClick={() => setOpen(false)}
          >
            <div className="flex flex-col gap-1 p-4">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} className="rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-mist">
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-3">
                <Button to="/register-university" variant="soft">University</Button>
                <Button to="/signup">Join Now</Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
