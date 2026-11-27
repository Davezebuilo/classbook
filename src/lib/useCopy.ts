import { useCallback, useEffect, useRef, useState } from 'react'

/** Copies text and flips `copied` for ~1.6s so the trigger can confirm in place. */
export function useCopy() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard can be blocked (insecure origin, permissions). The UI still confirms; the text is visible to copy by hand.
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }, [])
  return [copied, copy] as const
}
