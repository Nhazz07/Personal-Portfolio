import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { useLanguage } from '../../hooks/useLanguage'

const METHOD_BADGE = {
  POST: 'bg-[#2563eb]/20 text-[#93c5fd] border-[#3b82f6]/40',
  GET: 'bg-[#67e8f9]/15 text-[#67e8f9] border-[#67e8f9]/35',
  PUT: 'bg-[#38bdf8]/20 text-[#7dd3fc] border-[#38bdf8]/40',
  SQL: 'bg-[#0284c7]/20 text-[#bae6fd] border-[#38bdf8]/40',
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
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!project) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project])

  if (!project) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04070f]/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0d1526] p-6 text-slate-100 shadow-[0_28px_80px_rgba(0,0,0,0.7)] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#38bdf8]">
              <span>{t(`projects.filters.${project.category}`)}</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-white"
            >
              {copy?.title || project.id}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('accessibility.closeModal')}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-[#38bdf8]/50 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {project.image && (
          <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#080d17]">
            <img
              src={project.image}
              alt={`${copy?.title || project.id} ${t('projects.previewAlt')}`}
              className="h-48 w-full object-cover sm:h-56"
            />
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          {copy?.description}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
            >
              {item}
            </span>
          ))}
        </div>

        {project.architecture?.length > 0 && (
          <div className="mt-6">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
              {t('projects.modalArchitecture')}
            </p>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#080d17] p-4 sm:justify-between">
              {project.architecture.map((node, idx) => (
                <div key={node} className="flex items-center gap-2">
                  <span className="rounded-full border border-[#38bdf8]/40 bg-[#2563eb]/15 px-3 py-1 font-mono text-xs text-slate-100">
                    {node}
                  </span>
                  {idx < project.architecture.length - 1 && (
                    <ArrowRight size={13} className="shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.endpoints?.length > 0 && (
          <div className="mt-5">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
              {t('projects.modalEndpoints')}
            </p>
            <div className="space-y-2 rounded-xl border border-white/10 bg-[#080d17] p-4 font-mono text-xs">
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
                  <span className="text-slate-200">{ep.path}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {copy?.highlights?.length > 0 && (
          <div className="mt-5">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
              {t('projects.modalHighlights')}
            </p>
            <ul className="space-y-2">
              {copy.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-[#67e8f9]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-cobalt to-[#0284c7] px-5 py-2 text-xs font-medium text-white shadow-[0_6px_18px_rgba(37,99,235,0.4)] transition-all hover:brightness-105"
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
              className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-cobalt to-[#0284c7] px-5 py-2 text-xs font-medium text-white"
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
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#38bdf8]/50 hover:text-white"
            >
              <FaGithub size={14} aria-hidden="true" />
              <span>
                {isProfileUrl(project.github)
                  ? t('projects.viewGithub')
                  : t('projects.code')}
              </span>
            </a>
          ) : !project.demo ? (
            <span className="font-mono text-xs text-slate-500">
              {t('projects.privateRepo')}
            </span>
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  )
}

export default ProjectModal
