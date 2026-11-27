import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Archive, Bell, LayoutGrid, PartyPopper, Search, Settings, UserRound } from 'lucide-react'
import { Picture } from '../ui/Picture'
import { Button } from '../ui/Button'
import { SiteFooter } from './SiteFooter'
import { AnimatedOutlet } from './AnimatedOutlet'
import { me } from '../../data/people'
import { cn } from '../../lib/cn'
import { page, springSnappy } from '../../lib/motion'
import { useToast } from '../ui/Toast'

const nav = [
  { to: '/dashboard', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/dashboard/profile', label: 'Profile', icon: UserRound },
  { to: '/dashboard/nudges', label: 'Nudges', icon: PartyPopper, badge: 3 },
  { to: '/dashboard/archive', label: 'Archive', icon: Archive },
]

export function DashboardLayout() {
  const { pathname } = useLocation()
  const search = useRef<HTMLInputElement>(null)
  const [bellSeen, setBellSeen] = useState(false)
  const toast = useToast()

  // ⌘K / Ctrl+K jumps to search — the shortcut is advertised inside the field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        search.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="min-h-dvh bg-canvas lg:grid lg:grid-cols-[256px_1fr]">
      <aside className="sticky top-0 z-40 hidden h-dvh flex-col border-r border-line/60 bg-canvas px-6 py-8 lg:flex">
        <NavLink to="/" className="px-2">
          <span className="block font-display text-2xl leading-none text-midnight">ClassBook</span>
          <span className="mt-1.5 block text-xs tracking-[0.12em] text-slate uppercase">Class of 2024</span>
        </NavLink>
        <nav aria-label="Dashboard" className="-mx-6 mt-14 flex flex-col gap-2">
          {nav.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => cn('group relative flex items-center gap-3.5 px-7 py-3 text-[15px] transition-colors', isActive ? 'font-semibold text-brand' : 'text-body hover:text-ink')}>
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="dash-rail" transition={springSnappy} className="absolute inset-y-1 left-1.5 w-[3px] rounded-full bg-brand" />}
                  <Icon className="size-5 transition-transform duration-300 ease-spring group-hover:scale-110 group-hover:-rotate-6" strokeWidth={isActive ? 2.2 : 1.8} />
                  {label}
                  {badge && !isActive && <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-brand-soft px-1.5 text-[11px] font-bold text-brand">{badge}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto space-y-8">
          <Button className="w-full" size="lg" onClick={() => toast('Yearbook signed — thanks, Julian ✍️')}>
            Sign Yearbook
          </Button>
          <div className="flex items-center gap-3">
            <Picture name={me.avatar} alt="" className="size-10 rounded-full" />
            <div>
              <p className="text-sm font-semibold text-ink">{me.name}</p>
              <p className="text-[10px] tracking-wide text-slate uppercase">{me.title}</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-line/60 bg-white/85 px-4 backdrop-blur-xl sm:px-8">
          <NavLink to="/" className="font-display text-xl text-midnight lg:hidden">CB</NavLink>
          <label className="group relative flex h-8 w-full max-w-md items-center rounded-full bg-mist px-4 ring-brand/30 transition-[box-shadow,background-color] focus-within:bg-white focus-within:ring-4">
            <span className="sr-only">Search</span>
            <input ref={search} placeholder="Search for classmates or memories..." className="w-full bg-transparent pl-6 text-sm text-ink outline-none placeholder:text-muted" />
            <Search className="absolute left-4 size-3.5 text-muted transition-colors group-focus-within:text-brand" />
            <kbd className="hidden rounded border border-line bg-white px-1.5 font-sans text-[10px] text-faint sm:block">⌘K</kbd>
          </label>
          <div className="ml-auto flex items-center gap-1">
            <button aria-label="Notifications" onClick={() => setBellSeen(true)} className="group relative grid size-10 place-items-center rounded-full text-body hover:bg-mist">
              <Bell className="size-5 origin-top group-hover:animate-[ring_0.8s_ease-in-out]" />
              <AnimatePresence>{!bellSeen && <motion.span exit={{ scale: 0 }} className="absolute top-2 right-2.5 size-2 rounded-full bg-brand ring-2 ring-white" />}</AnimatePresence>
            </button>
            <button aria-label="Settings" className="group grid size-10 place-items-center rounded-full text-body hover:bg-mist">
              <Settings className="size-5 transition-transform duration-700 ease-out-quint group-hover:rotate-90" />
            </button>
            <span className="mx-3 h-8 w-px bg-line" />
            <Picture name={me.header} alt="Your account" className="size-10 rounded-full ring-2 ring-transparent transition-shadow hover:ring-brand/40" />
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.main key={pathname} variants={page} initial="initial" animate="enter" exit="exit" className="flex-1 px-4 pt-10 pb-24 sm:px-8 lg:px-10">
            <AnimatedOutlet />
          </motion.main>
        </AnimatePresence>

        {/* Mobile tab bar replaces the sidebar under lg. */}
        <nav aria-label="Dashboard" className="fixed inset-x-3 bottom-3 z-40 flex justify-around rounded-2xl border border-line bg-white/90 p-1.5 shadow-lift backdrop-blur-xl lg:hidden">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => cn('relative flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium', isActive ? 'text-brand' : 'text-muted')}>
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="dash-tab" transition={springSnappy} className="absolute inset-0 rounded-xl bg-brand-soft" />}
                  <Icon className="relative size-5" />
                  <span className="relative">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <SiteFooter className="bg-transparent" />
      </div>
    </div>
  )
}
