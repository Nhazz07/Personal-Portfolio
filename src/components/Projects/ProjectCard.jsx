import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import { useLanguage } from '../../hooks/useLanguage'

const STATUS_STYLES = {
  live: 'border-accent/30 bg-accent/10 text-accent',
  backend: 'border-electric/30 bg-electric/10 text-electric',
  fullstack: 'border-violet/35 bg-violet/15 text-violet',
  inProgress: 'border-border-strong bg-ink-soft text-mist-faint',
}

function ProjectCard({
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

  return (
    <article className="group glass flex h-full flex-col rounded-2xl p-4 transition-all duration-200 hover:border-violet/40 hover:shadow-[0_12px_32px_rgba(79,107,255,0.1)]">
      {/* Clickable visual preview */}
      <button
        type="button"
        onClick={onOpenDetails}
        aria-label={`${title} — ${t(`projects.${detailLabelKey || 'details'}`)}`}
        className="relative mb-4 block h-36 w-full cursor-pointer overflow-hidden rounded-xl border border-border text-left focus-visible:outline-2 focus-visible:outline-violet"
      >
        <ProjectVisual
          visual={visual}
          image={image}
          alt={`${title} ${t('projects.previewAlt')}`}
        />
      </button>

      {/* Title + Status */}
      <div className="flex items-start justify-between gap-2.5">
        <h3 className="font-display text-base font-semibold leading-snug text-mist">
          {title}
        </h3>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="font-mono text-[11px] text-mist-faint">{year}</span>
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
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mist-muted">
        {description}
      </p>

      {/* Stack Pills */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-border bg-ink-soft/60 px-2.5 py-0.5 font-mono text-[11px] text-mist-muted"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Clean Editorial Footer Links */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs font-medium">
        <div className="flex items-center gap-3">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-teal transition-opacity hover:opacity-80"
            >
              <span>{t('projects.liveDemo')}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}

          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-mist-muted transition-colors hover:text-mist"
            >
              <span>{t('projects.code')}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ) : (
            <span className="font-mono text-[11px] font-normal text-mist-faint">
              {t('projects.privateRepo')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenDetails}
          className="inline-flex cursor-pointer items-center gap-1 text-mist transition-colors hover:text-violet"
        >
          <span>{t(`projects.${detailLabelKey || 'details'}`)}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

export default ProjectCard
