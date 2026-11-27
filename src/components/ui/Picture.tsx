import { useState } from 'react'
import { cn } from '../../lib/cn'

type Props = {
  /** Base name of an image in public/images (see scripts/optimize-images.mjs). */
  name: string
  alt: string
  className?: string
  imgClassName?: string
  priority?: boolean
}

/** AVIF → WebP with 1x/2x density, lazy by default, fades in once decoded so images never "pop". */
export function Picture({ name, alt, className, imgClassName, priority }: Props) {
  const [loaded, setLoaded] = useState(false)
  const src = (ext: string) => `/images/${name}-1x.${ext} 1x, /images/${name}-2x.${ext} 2x`
  return (
    <picture className={cn('block overflow-hidden bg-mist', className)}>
      <source type="image/avif" srcSet={src('avif')} />
      <source type="image/webp" srcSet={src('webp')} />
      <img
        src={`/images/${name}-1x.webp`}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        onLoad={() => setLoaded(true)}
        // Covers cached images whose load event fired before hydration.
        ref={(el) => { if (el?.complete) setLoaded(true) }}
        className={cn(
          'size-full object-cover transition-[opacity,scale,filter] duration-700 ease-out-quint',
          loaded ? 'scale-100 opacity-100 blur-0' : 'scale-[1.03] opacity-0 blur-sm',
          imgClassName,
        )}
      />
    </picture>
  )
}
