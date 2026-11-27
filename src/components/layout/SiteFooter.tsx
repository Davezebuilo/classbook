import { Link } from 'react-router'
import { cn } from '../../lib/cn'

const links = ['About Us', 'Terms of Service', 'Privacy Policy', 'Institutional Support']

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn('bg-cloud', className)}>
      <div className="mx-auto flex max-w-[1216px] flex-col items-center gap-6 px-6 py-12 text-center lg:flex-row lg:justify-between lg:text-left">
        <Link to="/" className="font-display text-lg text-midnight">
          ClassBook
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {links.map((l) => (
            <a key={l} href="#" onClick={(e) => e.preventDefault()} className="relative font-public text-sm text-slate transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100">
              {l}
            </a>
          ))}
        </nav>
        <p className="text-sm text-slate">© 2026 ClassBook African University Archives</p>
      </div>
    </footer>
  )
}
