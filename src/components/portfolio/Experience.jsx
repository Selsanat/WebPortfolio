import { useI18n } from '../../i18n'
import './Experience.css'

export default function Experience() {
  const { content, ui } = useI18n()
  return (
    <section id="experience" className="experience">
      <h2 data-animate>{ui.sections.experience}</h2>
      <div className="experience__timeline">
        {content.experience.map((exp) => (
          <div key={exp.company} className="experience__item" data-animate>
            <div className="experience__dot" />
            <div className="experience__card">
              <h3 className="experience__company">{exp.company}</h3>
              <p className="experience__role">
                {exp.role} <span className="experience__type">· {exp.type}</span>
              </p>
              <div className="experience__meta">
                <span className="experience__pill">{exp.dates}</span>
                <span className="experience__pill">{exp.location}</span>
              </div>
              <ul className="experience__highlights">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              {exp.tags && (
                <div className="experience__tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="experience__tag">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
