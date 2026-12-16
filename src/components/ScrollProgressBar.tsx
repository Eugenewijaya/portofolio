import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Silky spring-physics scroll progress ribbon pinned at the top viewport edge.
 */
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-[#CC5731] via-[#E59856] to-[#CC5731] pointer-events-none"
    />
  )
}
