import { useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { AnimatedOutlet } from './AnimatedOutlet'
import { page } from '../../lib/motion'

export function SiteLayout() {
  const { pathname } = useLocation()
  return (
    <>
      <SiteHeader />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main key={pathname} variants={page} initial="initial" animate="enter" exit="exit">
          <AnimatedOutlet />
        </motion.main>
      </AnimatePresence>
      <SiteFooter />
    </>
  )
}
