import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { useLanguage } from '../../hooks/useLanguage'

const METHOD_BADGE = {
  POST: 'bg-[#4f6bff]/25 text-[#93c5fd] border-[#4f6bff]/40',
  GET: 'bg-[#10b981]/20 text-[#34d399] border-[#10b981]/40',
  PUT: 'bg-[#f59e0b]/20 text-[#fbbf24] border-[#f59e0b]/40',
  SQL: 'bg-[#9b5cff]/25 text-[#d8b4fe] border-[#9b5cff]/40',
}

function isProfileUrl(url) {
  if (!url) return false
  try {
    const parts = new URL(url).pathname.split('/').filter(Boolean)
    return parts.length <= 1
  } catch {
    return false
  }
}

function ProjectModal({ project, copy, onClose }) {
  const { t } = useLanguage()

  useEffect(() => {
    if (!project) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-strong relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-teal">
              <span>{t(`projects.filters.${project.category}`)}</span>
              <span className="text-mist-faint">·</span>
              <span className="text-mist-faint">{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-bold text-mist"
            >
              {copy?.title || project.id}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('accessibility.closeModal')}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-mist-muted transition-colors hover:border-border-strong hover:text-mist"
          >
            <X size={16} />
          </button>
        </div>

        {project.image && (
          <div className="mt-5 overflow-hidden rounded-xl border border-border bg-ink-soft">
            <img
              src={project.image}
              alt={`${copy?.title || project.id} ${t('projects.previewAlt')}`}
              className="h-48 w-full object-cover sm:h-52"
            />
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-mist-muted">
          {copy?.description}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-ink-soft/70 px-3 py-1 font-mono text-xs text-mist-muted"
            >
              {item}
            </span>
          ))}
        </div>

        {project.architecture?.length > 0 && (
          <div className="mt-6">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-mist-faint">
              {t('projects.modalArchitecture')}
            </p>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#0c0e1a] p-4 sm:justify-between">
              {project.architecture.map((node, idx) => (
                <div key={node} className="flex items-center gap-2">
                  <span className="rounded-full border border-[#4f6bff]/45 bg-[#4f6bff]/15 px-3 py-1 font-mono text-xs text-[#edeffc]">
                    {node}
                  </span>
                  {idx < project.architecture.length - 1 && (
                    <ArrowRight size={13} className="shrink-0 text-[#9b5cff]" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.endpoints?.length > 0 && (
          <div className="mt-5">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-mist-faint">
              {t('projects.modalEndpoints')}
            </p>
            <div className="space-y-2 rounded-xl border border-white/10 bg-[#0c0e1a] p-4 font-mono text-xs">
              {project.endpoints.map((ep) => (
                <div
                  key={`${ep.method}-${ep.path}`}
                  className="flex items-center gap-3 overflow-x-auto"
                >
                  <span
                    className={`inline-flex min-w-11 justify-center rounded border px-1.5 py-0.5 text-[10px] font-semibold ${
                      METHOD_BADGE[ep.method] || METHOD_BADGE.GET
                    }`}
                  >
                    {ep.method}
                  </span>
                  <span className="text-[#e2e8f0]">{ep.path}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {copy?.highlights?.length > 0 && (
          <div className="mt-5">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-mist-faint">
              {t('projects.modalHighlights')}
            </p>
            <ul className="space-y-2">
              {copy.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm text-mist-muted"
                >
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-4">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-electric to-violet px-5 py-2 text-xs font-medium text-white shadow-[0_6px_18px_rgba(79,107,255,0.28)] transition-transform hover:scale-[1.02]"
            >
              <span>{t('projects.liveDemo')}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}

          {project.docs && (
            <a
              href={project.docs}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-electric to-violet px-5 py-2 text-xs font-medium text-white"
            >
              <span>{t('projects.apiDocs')}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-mist transition-colors hover:border-violet"
            >
              <FaGithub size={14} aria-hidden="true" />
              <span>
                {isProfileUrl(project.github)
                  ? t('projects.viewGithub')
                  : t('projects.code')}
              </span>
            </a>
          ) : (
            <span className="font-mono text-xs text-mist-faint">
              {t('projects.privateRepo')}
            </span>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}

export default ProjectModal
