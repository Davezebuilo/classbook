import { useState } from 'react'
import { useOutlet } from 'react-router'

/** Freezes the outlet element so the exiting page keeps its own content while AnimatePresence plays its exit. */
export function AnimatedOutlet() {
  const outlet = useOutlet()
  const [frozen] = useState(outlet)
  return frozen
}
