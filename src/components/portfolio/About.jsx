import { useI18n } from '../../i18n'
import './About.css'

export default function About() {
  const { content, ui } = useI18n()
  const { bio, interests } = content.about

  return (
    <section id="about" className="about">
      <h2 data-animate>{ui.sections.about}</h2>
      <div className="about__layout" data-animate>
        <div className="about__bio">
          <p>{bio}</p>
        </div>
        <div className="about__interests">
          {interests.map((interest) => (
            <div key={interest.label} className="about__interest">
              <strong className="about__interest-label">{interest.label}</strong>
              <p className="about__interest-detail">{interest.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
