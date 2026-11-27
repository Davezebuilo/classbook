import { Link } from 'react-router'
import { cn } from '../../lib/cn'

export function Logo({ dark, mark = true, className }: { dark?: boolean; mark?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="ClassBook home" className={cn('group/logo inline-flex items-center gap-2.5', className)}>
      {mark && (
        <span className="size-7 rounded-md bg-brand transition-[border-radius,rotate] duration-500 ease-spring group-hover/logo:rotate-[-8deg] group-hover/logo:rounded-[10px]" />
      )}
      <span className={cn('font-display text-xl leading-none', dark ? 'text-white' : 'text-ink')}>ClassBook</span>
    </Link>
  )
}
