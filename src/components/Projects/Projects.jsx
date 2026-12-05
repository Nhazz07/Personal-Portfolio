import SectionHeading from '../UI/SectionHeading'
import ProjectCard from './ProjectCard'
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/projects'
import { useLanguage } from '../../hooks/useLanguage'

function Projects({ activeCategory = 'all', onCategoryChange }) {
  const { t } = useLanguage()
  const translatedItems = t('projects.items')

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t('projects.eyebrow')}
            title={t('projects.title')}
            subtitle={t('projects.subtitle')}
            align="left"
            className="mb-0"
          />

          {/* Interactive category filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass flex flex-wrap items-center gap-1.5 rounded-full p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange?.(category)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-linear-to-r from-electric to-violet text-white shadow-[0_4px_14px_rgba(79,107,255,0.35)]'
                      : 'text-mist-muted hover:text-mist'
                  }`}
                >
                  {t(`projects.filters.${category}`)}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, i) => {
            const copy = translatedItems[project.id] || {}
            return (
              <ProjectCard
                key={project.id}
                {...project}
                title={copy.title || project.id}
                description={copy.description || ''}
                delay={(i % 3) * 0.06}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
