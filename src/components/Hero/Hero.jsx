import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Eye,
  FileDown,
  GraduationCap,
  MapPin,
  Store,
  Target,
} from 'lucide-react'
import { FaDocker, FaJava, FaReact } from 'react-icons/fa'
import { SiMysql, SiPostgresql, SiSpringboot } from 'react-icons/si'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../../data/social'
import { useLanguage } from '../../hooks/useLanguage'
import ProfilePhoto from '../../assets/images/profile-manga.jpg'
import Resume from '../../assets/resume/SUMPANHA.pdf'
import ResumeModal from './ResumeModal'

const FACT_ICONS = [GraduationCap, Target, Store, MapPin]

const CORE_STACK = [
  { name: 'Java', icon: FaJava, color: '#ED8B00' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'React', icon: FaReact, color: '#61DAFB' },
  { name: 'Docker', icon: FaDocker, color: '#2496ED' },
]

function Hero() {
  const { t } = useLanguage()
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const githubLink = SOCIAL_LINKS.find((s) => s.label === 'GitHub')?.href
  const linkedinLink = SOCIAL_LINKS.find((s) => s.label === 'LinkedIn')?.href
  const facts = t('hero.facts')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      const input = document.createElement('input')
      input.value = CONTACT_EMAIL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Calm Editorial Pitch + High-Contrast Actions */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs text-mist-muted"
          >
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{t('hero.status')}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mt-5 font-display text-5xl font-bold tracking-tight text-mist sm:text-6xl"
          >
            Sum Panha<span className="text-gradient">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-3 font-mono text-sm font-medium text-teal sm:text-base"
          >
            {t('hero.role')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-mist-muted sm:text-base sm:leading-7"
          >
            {t('hero.intro')}
          </motion.p>

          {/* Primary Split Resume CTA + Editorial Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center overflow-hidden rounded-full bg-linear-to-r from-electric to-violet text-white shadow-[0_8px_22px_rgba(79,107,255,0.3)]">
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <Eye size={15} aria-hidden="true" />
                <span>{t('hero.resume')}</span>
              </button>

              <span aria-hidden="true" className="h-5 w-px bg-white/25" />

              <a
                href={Resume}
                download="SUMPANHA.pdf"
                aria-label={t('accessibility.downloadResume')}
                title={t('hero.downloadPdf')}
                className="inline-flex items-center justify-center px-3.5 py-2.5 text-white transition-colors hover:bg-white/10"
              >
                <FileDown size={15} aria-hidden="true" />
              </a>
            </div>

            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-mist transition-colors hover:border-violet/50"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} className="text-mist-faint" aria-hidden="true" />
              </a>
            )}

            {linkedinLink && (
              <a
                href={linkedinLink}
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-mist transition-colors hover:border-violet/50"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} className="text-mist-faint" aria-hidden="true" />
              </a>
            )}
          </motion.div>

          {/* Direct Email + One-click Copy */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-mist-muted"
          >
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="transition-colors hover:text-mist"
            >
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] transition-colors ${
                copied
                  ? 'border-accent/40 bg-accent/15 text-accent'
                  : 'border-border bg-surface text-mist-muted hover:border-border-strong hover:text-mist'
              }`}
            >
              {copied ? (
                <>
                  <Check size={11} aria-hidden="true" />
                  {t('hero.copied')}
                </>
              ) : (
                <>
                  <Copy size={11} aria-hidden="true" />
                  {t('hero.copy')}
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Right: Elevated Profile & Real Personal Facts Card (Visual Depth Without Fake Code) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="min-w-0 lg:col-span-5"
        >
          <div className="glass relative overflow-hidden rounded-2xl p-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-violet/15 blur-3xl"
            />

            <div className="relative flex flex-col gap-4 md:grid md:grid-cols-[210px_1fr] md:items-center md:gap-6 lg:flex lg:flex-col lg:gap-4">
              {/* Clean Unobstructed Photo Frame — portrait on wide single-column tablet, balanced 16:10 on desktop/mobile */}
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border-strong bg-ink md:aspect-[3/4] lg:aspect-[16/10]">
                <img
                  src={ProfilePhoto}
                  alt={t('hero.imageAlt')}
                  className="h-full w-full object-cover object-[center_52%] brightness-[1.03] contrast-[1.04] transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10"
                />
              </div>

              <div className="min-w-0">
                {/* Clean Identity Row Below Photo (Zero Overlap) */}
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-base font-semibold text-mist">
                      Sum Panha
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-mist-muted">
                      {t('hero.cardSubtitle')}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-medium text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {t('hero.available')}
                  </span>
                </div>

                {/* 2x2 Real Personal Highlights */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {facts.map((fact, idx) => {
                    const Icon = FACT_ICONS[idx] || Target
                    return (
                      <div
                        key={fact.label}
                        className="rounded-xl border border-border bg-ink-soft/70 p-3"
                      >
                        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-mist-faint">
                          <Icon size={12} className="text-violet" aria-hidden="true" />
                          <span>{fact.label}</span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-mist">
                          {fact.value}
                        </p>
                      </div>
                    )
                  })}
                </div>

                {/* Core Stack Icons */}
                <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
                  {CORE_STACK.map(({ name, icon: Icon, color }) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ink-soft/70 px-2.5 py-1 font-mono text-[11px] text-mist-muted"
                    >
                      <Icon size={12} style={{ color }} aria-hidden="true" />
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  )
}

export default Hero
