import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import { useLanguage } from '../../hooks/useLanguage'

const STATUS_STYLES = {
  live: 'border-[#67e8f9]/35 bg-[#67e8f9]/10 text-[#67e8f9]',
  backend: 'border-[#3b82f6]/40 bg-[#2563eb]/15 text-[#93c5fd]',
  fullstack: 'border-[#38bdf8]/35 bg-[#0284c7]/15 text-[#7dd3fc]',
  inProgress: 'border-white/15 bg-white/[0.06] text-slate-300',
}

function ProjectCard({
  index = 0,
  title,
  description,
  year,
  status,
  tech,
  github,
  demo,
  image,
  visual,
  detailLabelKey,
  onOpenDetails,
}) {
  const { t } = useLanguage()
  const hasAnyLink = Boolean(demo || github)

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#0d1526]/85 p-4 shadow-[0_12px_36px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1.5 hover:border-[#38bdf8]/45 hover:shadow-[0_20px_48px_rgba(37,99,235,0.2)]"
    >
      {/* Clickable visual preview */}
      <button
        type="button"
        onClick={onOpenDetails}
        aria-label={`${title} — ${t(`projects.${detailLabelKey || 'details'}`)}`}
        className="relative mb-4 block h-40 w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#080d17] text-left focus-visible:outline-2 focus-visible:outline-cobalt"
      >
        <ProjectVisual
          visual={visual}
          image={image}
          alt={`${title} ${t('projects.previewAlt')}`}
        />
      </button>

      {/* Title + Year / Status */}
      <div className="flex items-start justify-between gap-2.5">
        <h3 className="font-display text-base font-bold leading-snug text-white">
          {title}
        </h3>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="font-mono text-[11px] text-slate-400">{year}</span>
          {status && (
            <span
              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                STATUS_STYLES[status] || STATUS_STYLES.backend
              }`}
            >
              {t(`projects.statuses.${status}`)}
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
        {description}
      </p>

      {/* Stack Pills */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-[#38bdf8]/30"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Clean Footer Links */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-xs font-medium">
        <div className="flex items-center gap-3">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-[#67e8f9] transition-colors hover:text-white"
            >
              <span>{t('projects.liveDemo')}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-slate-300 transition-colors hover:text-white"
            >
              <span>{t('projects.code')}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}

          {!hasAnyLink && (
            <span className="font-mono text-[11px] font-normal text-slate-500">
              {t('projects.privateRepo')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenDetails}
          className="inline-flex cursor-pointer items-center gap-1 text-slate-200 transition-colors hover:text-[#67e8f9]"
        >
          <span>{t(`projects.${detailLabelKey || 'details'}`)}</span>
          <ArrowRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  )
}

export default ProjectCard
