import { useRef } from 'react'
import Navigation from './Navigation'
import Hero from './Hero'
import FeaturedProject from './FeaturedProject'
import Experience from './Experience'
import ProjectsGrid from './ProjectsGrid'
import About from './About'
import Education from './Education'
import Contact from './Contact'
import { useScrollAnimations } from '../../hooks/useScrollAnimations'
import './Portfolio.css'

export default function Portfolio({ crtEnabled, onToggleCrt }) {
  const containerRef = useRef(null)
  useScrollAnimations(containerRef)

  return (
    <>
      <Navigation crtEnabled={crtEnabled} onToggleCrt={onToggleCrt} />
      <main className="portfolio" ref={containerRef}>
        <Hero />
        <FeaturedProject />
        <Experience />
        <ProjectsGrid />
        <About />
        <Education />
        <Contact />
      </main>
    </>
  )
}
