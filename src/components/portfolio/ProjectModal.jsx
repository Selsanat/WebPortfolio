import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n'
import MediaGallery from './MediaGallery'
import GenreTags from './GenreTags'
import ProjectFacts from './ProjectFacts'
import './ProjectModal.css'

export default function ProjectModal({ project, onClose }) {
  const { ui } = useI18n()
  const overlayRef = useRef(null)
  const [embedActive, setEmbedActive] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [onClose])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose()
  }

  if (!project) return null

  const details = project.details || {}
  const embed = project.embed

  return (
    <div className="modal-overlay" ref={overlayRef} onClick={handleOverlayClick}>
      <div className="modal-panel" role="dialog" aria-modal="true" aria-label={project.title}>
        <button className="modal-close" onClick={onClose} aria-label={ui.modal.close}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="modal-header">
          <div className="modal-header__top">
            <h2 className="modal-header__title">{project.title}</h2>
            <span className="modal-header__year">{project.year}</span>
          </div>
          {project.role && <p className="modal-header__role">{project.role}</p>}
          <GenreTags tags={project.genreTags} variant="modal" />
          <ProjectFacts facts={project.facts} variant="modal" />
          <div className="modal-header__tags">
            {project.engine && <span className="modal-header__tag">{project.engine}</span>}
            {project.language && <span className="modal-header__tag">{project.language}</span>}
            {project.tags && project.tags.map((tag) => (
              <span key={tag} className="modal-header__tag">{tag}</span>
            ))}
          </div>
        </div>

        {/* Playable WebGL build: only loads the iframe once the visitor opts in. */}
        {embed && (
          <div className="modal-embed">
            {embedActive ? (
              <div
                className="modal-embed__frame"
                style={{ aspectRatio: `${embed.width} / ${embed.height}` }}
              >
                <iframe
                  src={embed.src}
                  title={project.embedTitle || project.title}
                  allow="autoplay; fullscreen; gamepad; xr-spatial-tracking"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                type="button"
                className="modal-embed__cta"
                onClick={() => setEmbedActive(true)}
                style={project.cardImage ? { backgroundImage: `linear-gradient(rgba(44,39,35,0.55), rgba(44,39,35,0.75)), url("${project.cardImage}")` } : undefined}
              >
                <span className="modal-embed__play" aria-hidden="true">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
                <span className="modal-embed__label">{ui.modal.play}</span>
                <span className="modal-embed__sub">{ui.modal.playSub}</span>
              </button>
            )}
          </div>
        )}

        {project.media && project.media.length > 0 && (
          <MediaGallery media={project.media} />
        )}

        {details.description && (
          <div className="modal-section">
            <p className="modal-description">{details.description}</p>
          </div>
        )}

        <div className="modal-section">
          <h3>{ui.modal.built}</h3>
          <ul className="modal-list">
            {project.contributions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        {details.challenges && details.challenges.length > 0 && (
          <div className="modal-section">
            <h3>{ui.modal.challenges}</h3>
            <ul className="modal-list">
              {details.challenges.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        {details.learnings && details.learnings.length > 0 && (
          <div className="modal-section">
            <h3>{ui.modal.learned}</h3>
            <ul className="modal-list">
              {details.learnings.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        )}

        {(project.steam || project.link) && (
          <div className="modal-section modal-actions">
            {project.steam && (
              <a href={project.steam} className="modal-cta modal-cta--steam" target="_blank" rel="noopener noreferrer">
                {ui.modal.steam}
              </a>
            )}
            {project.link && (
              <a href={project.link} className="modal-cta modal-cta--secondary" target="_blank" rel="noopener noreferrer">
                {ui.modal.itch}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
