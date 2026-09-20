import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

function ScrollToTop() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Prevent the browser from restoring the previous scroll position
    window.history.scrollRestoration = 'manual'

    // If the page is refreshed, always start at the top
    window.scrollTo(0, 0)

    const handleScroll = () => {
      setVisible(window.scrollY > 500)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)

      // Restore normal browser behavior when component unmounts
      window.history.scrollRestoration = 'auto'
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={t('accessibility.scrollToTop')}
          initial={{
            opacity: 0,
            scale: 0.6,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 0.6,
          }}
          transition={{
            duration: 0.2,
          }}
          className="
            fixed
            bottom-6
            right-6
            z-50
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-gradient-to-r
            from-electric
            to-violet
            text-mist
            shadow-[0_8px_24px_rgba(79,107,255,0.35)]
            transition-transform
            hover:scale-110
          "
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop
