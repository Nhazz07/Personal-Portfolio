import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code2, FolderKanban } from 'lucide-react'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import SkillsGitHubTab from './SkillsGitHubTab'
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/projects'
import { useLanguage } from '../../hooks/useLanguage'

const TABS = [
  { id: 'projects', icon: FolderKanban },
  { id: 'skills', icon: Code2 },
]

function PortfolioSection({
  activeTab,
  onTabChange,
  activeCategory,
  onCategoryChange,
}) {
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

  const normalizedTab = activeTab === 'skills' ? 'skills' : 'projects'

  return (
    <section id="portfolio" className="relative scroll-mt-4 px-6 pb-20 pt-24 sm:pb-24 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        {/* Centered Portfolio Title + Floating Dark Glass 2-Tab Segmented Control */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col items-center text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t('portfolio.title')}
          </h2>
          <p className="mt-2.5 max-w-xl text-sm text-slate-400 sm:text-base">
            {t('portfolio.subtitle')}
          </p>

          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="mt-7 inline-flex items-center justify-center gap-1 rounded-2xl border border-white/12 bg-[#0d1526]/90 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md"
          >
            {TABS.map(({ id, icon: Icon }) => {
              const isSelected = normalizedTab === id
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onTabChange?.(id)}
                  className={`relative inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portfolioActiveTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-linear-to-r from-cobalt to-[#0284c7] shadow-[0_6px_18px_rgba(37,99,235,0.45)]"
                    />
                  )}
                  <Icon size={15} className="relative z-10" aria-hidden="true" />
                  <span className="relative z-10">{t(`portfolio.tabs.${id}`)}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Tab 1: Projects Grid + Category Filter */}
          {normalizedTab === 'projects' ? (
            <motion.div
              key="tab-projects"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-7 flex flex-wrap items-center justify-center gap-2">
                {PROJECT_CATEGORIES.map((category) => {
                  const isSelected = activeCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => onCategoryChange?.(category)}
                      className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                        isSelected
                          ? 'border-[#38bdf8]/60 bg-linear-to-r from-cobalt to-[#0284c7] text-white shadow-[0_4px_14px_rgba(37,99,235,0.38)]'
                          : 'border-white/12 bg-[#0d1526]/80 text-slate-300 hover:border-[#38bdf8]/40 hover:text-white'
                      }`}
                    >
                      {t(`projects.filters.${category}`)}
                    </button>
                  )
                })}
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, idx) => {
                  const copy = translatedItems[project.id] || {}
                  return (
                    <ProjectCard
                      key={project.id}
                      index={idx}
                      {...project}
                      title={copy.title || project.id}
                      description={copy.description || ''}
                      onOpenDetails={() => setSelectedProjectId(project.id)}
                    />
                  )
                })}
              </div>
            </motion.div>
          ) : (
            /* Tab 2: Categorized Skills + Running Marquee + Live GitHub Graph & Repos */
            <motion.div
              key="tab-skills"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <SkillsGitHubTab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectModal
        project={selectedProject}
        copy={selectedCopy}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  )
}

export default PortfolioSection
