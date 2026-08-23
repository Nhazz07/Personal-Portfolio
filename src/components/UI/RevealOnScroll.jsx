import { motion } from 'framer-motion'

/**
 * Wraps children in a fade+rise animation that triggers once when scrolled into view.
 * Keeps every section's "reveal on scroll" behavior consistent without repeating
 * the same motion config everywhere.
 */
function RevealOnScroll({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default RevealOnScroll
