import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ImageUp, X } from 'lucide-react'
import { cn } from '../../lib/cn'

/** Drag-and-drop image picker with local preview. Files never leave the browser (portfolio build). */
export function Dropzone({ label, hint, onFile, className }: { label: string; hint: string; onFile?: (url: string | null) => void; className?: string }) {
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState('')

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview) }, [preview])

  const take = (file?: File) => {
    if (!file) return
    if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) return setError('PNG, JPG or WebP only')
    if (file.size > 2 * 1024 * 1024) return setError('That file is over 2MB')
    setError('')
    const url = URL.createObjectURL(file)
    setPreview(url)
    onFile?.(url)
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]) }}
      className={cn(
        'relative grid min-h-[156px] place-items-center rounded-lg border border-dashed p-4 text-center transition-[border-color,background-color,transform] duration-300',
        over ? 'scale-[1.01] border-brand bg-brand-soft/60' : 'border-line hover:border-outline hover:bg-canvas',
        className,
      )}
    >
      <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => take(e.target.files?.[0])} aria-label={label} />
      <AnimatePresence mode="wait">
        {preview ? (
          <motion.div key="p" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative">
            <img src={preview} alt="Selected upload preview" className="size-20 rounded-xl object-cover shadow-card" />
            <button type="button" aria-label="Remove image" onClick={() => { setPreview(null); onFile?.(null) }} className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-ink text-white transition-transform hover:scale-110">
              <X className="size-3.5" />
            </button>
          </motion.div>
        ) : (
          <motion.button key="e" type="button" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => input.current?.click()} className="flex flex-col items-center gap-1">
            <motion.span animate={over ? { y: -4 } : { y: 0 }} className="mb-1 text-brand/70">
              <ImageUp className="size-6" />
            </motion.span>
            <span className="text-[13px] font-medium text-brand">{over ? 'Drop it here' : label}</span>
            <span className={cn('text-[11px]', error ? 'text-danger' : 'text-faint')}>{error || hint}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
