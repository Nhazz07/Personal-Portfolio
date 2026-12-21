import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ProfileManga from '../../assets/images/profile-manga.jpg'
import { useLanguage } from '../../hooks/useLanguage'

function Hero() {
  const { t } = useLanguage()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#080d17] pb-16 pt-32 sm:pb-24"
    >
      {/* Full-bleed atmospheric backdrop with subtle scroll parallax */}
      <motion.div
        style={{ y: imageY }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={ProfileManga}
          alt={t('about.mangaAlt')}
          className="h-full w-full scale-[1.06] object-cover object-[center_52%] brightness-[0.56] contrast-[1.08] saturate-[0.88]"
        />

        {/* Atmospheric cobalt-cyan & deep midnight vignette fading cleanly into About */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-[#080d17]/78 via-[#0b1529]/36 to-[#080d17]"
        />
        <div
          aria-hidden="true"
          className="animate-aura-pulse absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_18%,rgba(37,99,235,0.3),rgba(103,232,249,0.08)_46%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-52 bg-linear-to-t from-[#080d17] via-[#080d17]/88 to-transparent"
        />
      </motion.div>

      {/* Centered Atmospheric Hero Typography */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080d17]/65 px-4 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-md"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#67e8f9] shadow-[0_0_10px_#67e8f9]" />
          <span>{t('hero.badge')}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-6xl sm:leading-[1.08]"
        >
          {t('hero.titleLine1')}{' '}
          <span className="bg-linear-to-r from-[#60a5fa] via-[#67e8f9] to-[#38bdf8] bg-clip-text text-transparent">
            {t('hero.titleAccent')}
          </span>{' '}
          {t('hero.titleLine2')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-xl text-sm text-slate-300 sm:text-base"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-12 inline-flex flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300/80 transition-colors hover:text-[#67e8f9]"
        >
          <span>{t('hero.scrollHint')}</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={16} />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  )
}

export default Hero
