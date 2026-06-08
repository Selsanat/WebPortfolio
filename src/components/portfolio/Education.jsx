import { useI18n } from '../../i18n'
import './Education.css'

export default function Education() {
  const { content, ui } = useI18n()
  const { school, location, program, years, details, coursework } = content.education

  return (
    <section id="education" className="education">
      <h2 data-animate>{ui.sections.education}</h2>
      <div className="education__card" data-animate>
        <h3 className="education__school">{school}</h3>
        <p className="education__program">{program}</p>
        <div className="education__meta">
          <span className="education__pill">{years}</span>
          <span className="education__pill">{location}</span>
        </div>
        <p className="education__details">{details}</p>
        <div className="education__coursework">
          {coursework.map((item) => (
            <span key={item} className="education__tag">{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
