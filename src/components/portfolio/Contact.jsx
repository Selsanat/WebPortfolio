import { useI18n } from '../../i18n'
import './Contact.css'

export default function Contact() {
  const { content, ui } = useI18n()
  const { heading, email, phone, links } = content.contact

  return (
    <section id="contact" className="contact">
      <h2 className="contact__heading" data-animate>{heading}</h2>
      <a href={`mailto:${email}`} className="contact__cta">
        {email}
      </a>
      <a href={`tel:${phone.replace(/\s/g, '')}`} className="contact__phone">
        {phone}
      </a>
      <div className="contact__links">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            className="contact__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
      <p className="contact__footer">{ui.contact.footer}</p>
    </section>
  )
}
