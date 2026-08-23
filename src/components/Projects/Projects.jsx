import SectionHeading from '../UI/SectionHeading'
import ProjectCard from './ProjectCard'
import { PROJECTS } from '../../data/projects'

function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A mix of frontend, backend, and full-stack work — spanning coursework and independent builds."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} {...project} delay={(i % 3) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
