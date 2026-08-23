import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Thin gradient bar fixed to the very top of the viewport that fills
 * as the user scrolls through the page.
 */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-electric to-violet"
    />
  )
}

export default ScrollProgress
