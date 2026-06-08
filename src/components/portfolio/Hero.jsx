import { useI18n } from '../../i18n'
import './Hero.css'

export default function Hero() {
  const { content } = useI18n()
  const { name, title, oneLiner, links } = content.hero

  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__name">{name}</h1>
        <p className="hero__title">{title}</p>
        <p className="hero__oneliner">{oneLiner}</p>
        <div className="hero__links">
          {links.map((link) => {
            const isExternal = link.url.startsWith('http')
            return (
              <a
                key={link.label}
                href={link.url}
                className="hero__link"
                {...(link.download ? { download: '', target: '_blank', rel: 'noopener noreferrer' } : {})}
                {...(isExternal && !link.download ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.label}
              </a>
            )
          })}
        </div>
      </div>
      <div className="hero__scroll-indicator" aria-hidden="true">
        <span className="hero__chevron">&#8595;</span>
      </div>
    </section>
  )
}
