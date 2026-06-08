import { useState } from 'react'
import { useI18n } from '../../i18n'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import './ProjectsGrid.css'

export default function ProjectsGrid() {
  const { content, ui } = useI18n()
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="projects">
      <h2 data-animate>{ui.sections.projects}</h2>
      <div className="projects__grid">
        {content.projects.map((project) => (
          <ProjectCard key={project.id} project={project} onClick={setSelectedProject} />
        ))}
      </div>
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  )
}
