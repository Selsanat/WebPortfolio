import { useState, useEffect } from 'react'
import { useI18n } from '../../i18n'
import './Navigation.css'

export default function Navigation({ crtEnabled, onToggleCrt }) {
  const { lang, toggleLang, ui } = useI18n()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#" className="nav__logo">LB</a>
        <div className="nav__links">
          <a href="#experience" className="nav__link">{ui.nav.experience}</a>
          <a href="#projects" className="nav__link">{ui.nav.projects}</a>
          <a href="#about" className="nav__link">{ui.nav.about}</a>
          <a href="#contact" className="nav__link">{ui.nav.contact}</a>
          <button
            className="nav__lang-toggle"
            onClick={toggleLang}
            aria-label={ui.langToggle}
            title={ui.langToggle}
          >
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
          <button
            className={`nav__crt-toggle ${crtEnabled ? 'nav__crt-toggle--active' : ''}`}
            onClick={onToggleCrt}
            aria-label={crtEnabled ? 'Disable CRT effect' : 'Enable CRT effect'}
            title={crtEnabled ? 'Disable CRT effect' : 'Enable CRT effect'}
          >
            CRT
          </button>
        </div>
      </div>
    </nav>
  )
}
