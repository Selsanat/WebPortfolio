import { useState } from 'react'
import { useI18n } from '../../i18n'
import ProjectModal from './ProjectModal'
import Thumb from './Thumb'
import GenreTags from './GenreTags'
import ProjectFacts from './ProjectFacts'
import './FeaturedProject.css'

export default function FeaturedProject() {
  const { content, ui } = useI18n()
  const featured = content.featured
  const [showModal, setShowModal] = useState(false)

  const modalProject = {
    title: featured.title,
    year: featured.details.duration,
    role: featured.details.role,
    engine: 'Roblox Studio',
    language: 'Lua/Luau',
    genreTags: featured.genreTags,
    facts: featured.facts,
    tags: featured.tags,
    contributions: featured.contributions,
    details: featured.details,
    media: featured.media,
    link: null,
  }

  return (
    <section id="featured" className="featured">
      <h2 data-animate>{ui.sections.featured}</h2>
      <div className="featured__card" data-animate onClick={() => setShowModal(true)}>
        <div className="featured__image">
          <Thumb src={featured.cardImage} alt={`${featured.title} key art`} fit="contain" />
          <span className="featured__pill">{ui.featured.flagship}</span>
        </div>
        <div className="featured__content">
          <div className="featured__metric">
            <span className="featured__metric-number">{featured.metric}</span>
            <span className="featured__metric-label">{featured.metricLabel}</span>
          </div>
          <h3 className="featured__title">{featured.title}</h3>
          <GenreTags tags={featured.genreTags} />
          <ProjectFacts facts={featured.facts} />
          <p className="featured__context">{featured.context}</p>
          <ul className="featured__contributions">
            {featured.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="featured__tags">
            {featured.tags.map((tag) => (
              <span key={tag} className="featured__tag">{tag}</span>
            ))}
          </div>
          <span className="featured__more">{ui.featured.more}</span>
        </div>
      </div>
      {showModal && (
        <ProjectModal project={modalProject} onClose={() => setShowModal(false)} />
      )}
    </section>
  )
}
