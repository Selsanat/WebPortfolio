import { useI18n } from '../../i18n'
import Thumb from './Thumb'
import GenreTags from './GenreTags'
import ProjectFacts from './ProjectFacts'
import './ProjectCard.css'

export default function ProjectCard({ project, onClick }) {
  const { ui } = useI18n()
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick(project)
    }
  }

  return (
    <article
      className="project-card"
      data-animate
      role="button"
      tabIndex={0}
      onClick={() => onClick(project)}
      onKeyDown={handleKeyDown}
    >
      <div className="project-card__media">
        <Thumb src={project.cardImage} alt={`${project.title} screenshot`} fit={project.imageFit} />
        {project.embed && (
          <span className="project-card__badge project-card__badge--play">{ui.card.playable}</span>
        )}
        {project.steam ? (
          <span className="project-card__badge project-card__badge--itch">{ui.card.steam}</span>
        ) : project.link ? (
          <span className="project-card__badge project-card__badge--itch">{ui.card.itch}</span>
        ) : null}
      </div>

      <div className="project-card__body">
        <div className="project-card__header">
          <h3 className="project-card__title">{project.title}</h3>
          <span className="project-card__year">{project.year}</span>
        </div>

        <GenreTags tags={project.genreTags} />

        <ProjectFacts facts={project.facts} />

        <p className="project-card__pitch">{project.pitch}</p>

        <div className="project-card__tags">
          <span className="project-card__tag">{project.engine}</span>
          <span className="project-card__tag">{project.language}</span>
        </div>

        <span className="project-card__more">{ui.card.more}</span>
      </div>
    </article>
  )
}
