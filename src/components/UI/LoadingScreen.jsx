import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'

function LoadingScreen() {
  const { t } = useLanguage()
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.6,
        ease: 'easeInOut',
      }}
      className="fixed inset-0 z-[100] flex min-h-screen w-full items-center justify-center overflow-hidden bg-ink px-6 text-center"
    >
      <motion.span
        className="max-w-[90vw] font-display text-xl font-medium leading-relaxed tracking-tight text-mist sm:text-2xl"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      >
        {t('loading.welcome')}
        <span className="text-gradient"> {t('loading.portfolio')}</span>
      </motion.span>
    </motion.div>
  )
}

export default LoadingScreen
