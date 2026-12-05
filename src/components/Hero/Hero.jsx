import { motion } from 'framer-motion'
import { ArrowRight, FileDown } from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/social'
import { useTypewriter } from '../../hooks/useTypewriter'
import { useLanguage } from '../../hooks/useLanguage'
import Resume from '../../assets/resume/SUMPANHA.pdf'
import HeroCodeCard from './HeroCodeCard'

function Hero() {
  const { t } = useLanguage()
  const typedRole = useTypewriter(t('hero.roles'))

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28 sm:pt-32"
    >
      {/* Subtle architectural dot grid + ambient glow */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-20 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-electric/20 blur-[120px]" />
        <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-violet/20 blur-[130px]" />
      </div>

      {/* 2-Column Split Hero */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Value Proposition & CTAs */}
        <div className="flex min-w-0 flex-col items-start text-left lg:col-span-6">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs text-mist-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            <span>{t('hero.statusBadge')}</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 font-display text-5xl font-bold tracking-tight text-mist sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
          >
            <span className="text-gradient">Sum Panha</span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-4 flex min-h-7 items-center font-mono text-sm font-medium text-teal sm:text-base"
          >
            <span>{typedRole}</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-teal"
            />
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-mist-muted sm:text-base"
          >
            {t('hero.description')}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={Resume}
              download="SUMPANHA.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-electric to-violet px-6 py-3 text-sm font-medium text-white shadow-[0_8px_24px_rgba(79,107,255,0.3)] transition-transform hover:scale-[1.03]"
            >
              <FileDown size={16} />
              {t('hero.resume')}
            </a>

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3 text-sm font-medium text-mist transition-colors hover:border-violet"
            >
              {t('hero.viewProjects')}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-7 flex items-center gap-3"
          >
            {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                aria-label={label}
                title={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-mist-muted transition-all hover:-translate-y-0.5 hover:border-violet/50 hover:text-mist"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Profile + Live Spring Boot Card */}
        <div className="min-w-0 lg:col-span-6">
          <HeroCodeCard />
        </div>
      </div>
    </section>
  )
}

export default Hero
