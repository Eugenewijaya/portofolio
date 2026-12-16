import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import ScrambleText from './ScrambleText'

/**
 * Kinetic vertical flip ticker cycling cleanly through Evid's real Palugada identities.
 */
export default function KineticRoleFlip() {
  const { t } = useLanguage()
  const roles = t.hero.roles
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % roles.length)
    }, 2800)

    return () => window.clearInterval(timer)
  }, [roles.length])

  const currentRole = roles[idx % roles.length] ?? roles[0]

  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-sm max-w-full overflow-hidden">
      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E59856] shrink-0">
        <ScrambleText text={t.hero.focusLabel} />
      </span>
      <div className="relative h-5 overflow-hidden flex items-center min-w-[205px] sm:min-w-[255px]">
        <AnimatePresence mode="wait">
          <motion.span
            key={currentRole}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className="text-xs font-bold text-[#F7F4EE] whitespace-nowrap"
          >
            {currentRole}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  )
}
