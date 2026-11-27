import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { LoaderCircle } from 'lucide-react'
import { cn } from '../../lib/cn'
import { springSnappy } from '../../lib/motion'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-hover shadow-[0_1px_0_rgb(255_255_255/0.2)_inset] hover:shadow-brand',
  soft: 'bg-brand-soft text-brand hover:bg-[#dbe2ff]',
  dark: 'bg-ink text-white hover:bg-navy',
  ghost: 'text-muted hover:text-ink hover:bg-mist',
  outline: 'border border-outline/60 text-body bg-white hover:border-ink/40 hover:text-ink',
  white: 'bg-white text-brand hover:bg-brand-soft',
  danger: 'text-danger hover:bg-danger/5',
} as const

const sizes = {
  xs: 'h-7 px-3 text-[11px] tracking-wider uppercase font-bold rounded-md gap-1.5',
  sm: 'h-9 px-4 text-sm font-semibold rounded-lg gap-2',
  md: 'h-11 px-5 text-[15px] font-semibold rounded-lg gap-2',
  lg: 'h-14 px-6 text-base font-semibold rounded-lg gap-2.5',
} as const

type Common = {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  loading?: boolean
  icon?: ReactNode
  /** Icon after the label; nudges right on hover. */
  trailing?: ReactNode
  className?: string
  children?: ReactNode
}

type AsButton = Common & Omit<ComponentPropsWithoutRef<'button'>, keyof Common | 'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd'> & { to?: undefined }
type AsLink = Common & { to: string; onClick?: () => void; 'aria-label'?: string }

const base =
  'group/btn relative inline-flex select-none items-center justify-center whitespace-nowrap transition-[background-color,color,box-shadow,border-color] duration-200 disabled:pointer-events-none disabled:opacity-50'

function Inner({ icon, trailing, loading, children }: Common) {
  return (
    <>
      <span className={cn('inline-flex items-center gap-[inherit] transition-opacity', loading && 'opacity-0')}>
        {icon}
        {children}
        {trailing && <span className="transition-transform duration-300 ease-out-quint group-hover/btn:translate-x-1">{trailing}</span>}
      </span>
      {loading && <LoaderCircle aria-hidden className="absolute size-5 animate-spin" />}
    </>
  )
}

const press = { whileTap: { scale: 0.97 }, whileHover: { y: -1 }, transition: springSnappy }
const MotionLink = motion.create(Link)

export const Button = forwardRef<HTMLButtonElement, AsButton | AsLink>(function Button(props, ref) {
  const { variant = 'primary', size = 'md', className, loading, icon, trailing, children } = props
  const cls = cn(base, variants[variant], sizes[size], className)
  const inner = <Inner {...{ icon, trailing, loading, children }} />
  if (props.to !== undefined) {
    return (
      <MotionLink to={props.to} onClick={props.onClick} aria-label={props['aria-label']} className={cls} {...press}>
        {inner}
      </MotionLink>
    )
  }
  const { variant: _v, size: _s, loading: _l, icon: _i, trailing: _t, className: _c, children: _ch, to: _to, ...rest } = props
  return (
    <motion.button ref={ref} className={cls} aria-busy={loading || undefined} disabled={rest.disabled || loading} {...press} {...rest}>
      {inner}
    </motion.button>
  )
})
