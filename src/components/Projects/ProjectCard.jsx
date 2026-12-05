import { ExternalLink, Lock } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import RevealOnScroll from '../UI/RevealOnScroll'
import ProjectVisual from './ProjectVisual'
import { useLanguage } from '../../hooks/useLanguage'

const STATUS_STYLES = {
  live: 'border-teal/30 bg-teal/10 text-teal',
  backend: 'border-electric/30 bg-electric/10 text-electric',
  inProgress: 'border-violet/30 bg-violet/10 text-violet',
}

function ProjectCard({
  title,
  description,
  tech,
  github,
  demo,
  image,
  visual,
  status,
  delay,
}) {
  const { t } = useLanguage()
  const hasLinks = Boolean(github || demo)

  return (
    <RevealOnScroll
      delay={delay}
      className="group glass flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet/35 hover:shadow-[0_12px_36px_rgba(79,107,255,0.12)]"
    >
      {/* Visual thumbnail or custom architecture/UI preview */}
      <div className="relative mb-4 h-40 overflow-hidden rounded-xl border border-border">
        <ProjectVisual
          visual={visual}
          image={image}
          alt={`${title} ${t('projects.previewAlt')}`}
        />
      </div>

      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold leading-snug text-mist">
          {title}
        </h3>

        {status && (
          <span
            className={`mt-0.5 shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
              STATUS_STYLES[status] || STATUS_STYLES.backend
            }`}
          >
            {t(`projects.statuses.${status}`)}
          </span>
        )}
      </div>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-mist-muted">
        {description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-border bg-ink-soft/60 px-2.5 py-1 font-mono text-[11px] text-mist-muted"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        {hasLinks ? (
          <div className="flex items-center gap-4">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-mist-muted transition-colors hover:text-mist"
              >
                <FaGithub size={14} aria-hidden="true" />
                {demo ? t('projects.code') : t('projects.viewGithub')}
              </a>
            )}

            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-violet transition-colors hover:text-electric"
              >
                <ExternalLink size={13} aria-hidden="true" />
                {t('projects.liveDemo')}
              </a>
            )}
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-mist-faint">
            <Lock size={12} aria-hidden="true" />
            {t('projects.privateRepo')}
          </span>
        )}
      </div>
    </RevealOnScroll>
  )
}

export default ProjectCard
