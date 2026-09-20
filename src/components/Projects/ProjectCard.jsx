import { Code2, ExternalLink } from 'lucide-react'
import RevealOnScroll from '../UI/RevealOnScroll'
import { useLanguage } from '../../context/LanguageContext'

function ProjectCard({ title, description, tech, github, demo, image, delay }) {
  const { t } = useLanguage()

  return (
    <RevealOnScroll
      delay={delay}
      className="group glass flex flex-col rounded-2xl p-6 transition-transform hover:-translate-y-1"
    >
      <div className="mb-4 h-32 overflow-hidden rounded-xl">
        <img
          src={image}
          alt={`${title} ${t('projects.previewAlt')}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <h3 className="font-display text-lg font-semibold text-mist">
        {title}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-mist-muted">
        {description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-mist-muted"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-3">
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-xs text-mist-muted transition-colors hover:text-mist"
        >
          <Code2 size={14} /> {t('projects.code')}
        </a>

        <a
          href={demo}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-xs text-mist-muted transition-colors hover:text-mist"
        >
          <ExternalLink size={14} /> {t('projects.liveDemo')}
        </a>
      </div>
    </RevealOnScroll>
  )
}
export default ProjectCard
