import { useState } from 'react'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/projects'
import { useLanguage } from '../../hooks/useLanguage'

function Projects({ activeCategory = 'all', onCategoryChange }) {
  const { t } = useLanguage()
  const translatedItems = t('projects.items')
  const [selectedProjectId, setSelectedProjectId] = useState(null)

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  const selectedProject =
    PROJECTS.find((p) => p.id === selectedProjectId) || null
  const selectedCopy = selectedProject
    ? translatedItems[selectedProject.id]
    : null

  return (
    <section id="work" className="scroll-mt-20 px-6 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl">
        {/* Clean Editorial Eyebrow + Filter Pills */}
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal">
              {t('projects.eyebrow')}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-mist sm:text-3xl">
              {t('projects.title')}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-mist-muted">
              {t('projects.subtitle')}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass inline-flex w-fit shrink-0 flex-wrap items-center gap-1 rounded-full p-1"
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
                  className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-linear-to-r from-electric to-violet text-white shadow-[0_4px_12px_rgba(79,107,255,0.3)]'
                      : 'text-mist-muted hover:text-mist'
                  }`}
                >
                  {t(`projects.filters.${category}`)}
                </button>
              )
            })}
          </div>
        </div>

        {/* 3-Column Visual Project Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const copy = translatedItems[project.id] || {}
            return (
              <ProjectCard
                key={project.id}
                {...project}
                title={copy.title || project.id}
                description={copy.description || ''}
                onOpenDetails={() => setSelectedProjectId(project.id)}
              />
            )
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        copy={selectedCopy}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  )
}

export default Projects
