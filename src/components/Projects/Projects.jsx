import SectionHeading from '../UI/SectionHeading'
import ProjectCard from './ProjectCard'
import { PROJECTS } from '../../data/projects'
import { useLanguage } from '../../context/LanguageContext'

function Projects() {
  const { t } = useLanguage()
  const translatedItems = t('projects.items')

  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t('projects.eyebrow')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.title}
              {...project}
              title={translatedItems[i].title}
              description={translatedItems[i].description}
              delay={(i % 3) * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
