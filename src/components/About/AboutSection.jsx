import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Check, Copy, Eye, FileDown } from 'lucide-react'
import Resume from '../../assets/resume/SUMPANHA.pdf'
import { CONTACT_EMAIL } from '../../data/social'
import { useLanguage } from '../../hooks/useLanguage'
import ResumeModal from '../Hero/ResumeModal'
import SpiritPortal from './SpiritPortal'

function AboutSection({ onJumpToProjects }) {
  const { t } = useLanguage()
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const scheduleCopiedReset = () => {
    setCopied(true)
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      scheduleCopiedReset()
    } catch {
      const input = document.createElement('input')
      input.value = CONTACT_EMAIL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      scheduleCopiedReset()
    }
  }

  return (
    <section id="about" className="relative scroll-mt-4 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Identity, a small anime portal, and the existing biography. */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: "Hi, I'm" + Large Name + View CV */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start lg:col-span-4"
          >
            <span className="font-display text-2xl font-semibold text-[#38bdf8] sm:text-3xl">
              {t('about.hi')}
            </span>

            <h2 className="mt-1.5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {t('about.name')}
            </h2>

            <p className="mt-3 font-mono text-xs text-slate-400">
              {t('about.role')}
            </p>

            {/* Primary Cobalt Pill CTA: Preview CV + Direct Download */}
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-7 inline-flex items-center overflow-hidden rounded-full bg-linear-to-r from-cobalt to-[#0284c7] text-white shadow-[0_10px_28px_rgba(37,99,235,0.4)] transition-shadow hover:shadow-[0_14px_34px_rgba(56,189,248,0.35)]"
            >
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-sm font-medium text-white"
              >
                <Eye size={15} aria-hidden="true" />
                <span>{t('about.viewCv')}</span>
              </button>

              <span aria-hidden="true" className="h-5 w-px bg-white/25" />

              <a
                href={Resume}
                download="SUMPANHA.pdf"
                aria-label={t('accessibility.downloadResume')}
                title={t('about.downloadPdf')}
                className="inline-flex items-center justify-center px-3.5 py-2.5 text-white transition-colors hover:bg-white/10"
              >
                <FileDown size={15} aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-4">
            <SpiritPortal />
          </div>

          {/* Right Column: Concise Bio + View Projects CTA + Email Copy */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start lg:col-span-4"
          >
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-7">
              {t('about.bio')}
            </p>

            <motion.a
              href="#portfolio"
              onClick={() => onJumpToProjects?.()}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-cobalt to-[#0284c7] px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_28px_rgba(37,99,235,0.38)] transition-shadow hover:shadow-[0_14px_34px_rgba(56,189,248,0.32)]"
            >
              <span>{t('about.viewProjects')}</span>
              <ArrowDownRight size={15} aria-hidden="true" />
            </motion.a>

            <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="transition-colors hover:text-[#67e8f9]"
              >
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] transition-colors ${
                  copied
                    ? 'border-[#67e8f9]/45 bg-[#67e8f9]/15 text-[#67e8f9]'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:border-[#38bdf8]/50 hover:text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check size={11} aria-hidden="true" />
                    {t('about.copied')}
                  </>
                ) : (
                  <>
                    <Copy size={11} aria-hidden="true" />
                    {t('about.copy')}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  )
}

export default AboutSection
