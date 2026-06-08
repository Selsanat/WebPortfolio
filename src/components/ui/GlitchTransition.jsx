import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './GlitchTransition.css'

export default function GlitchTransition({ active, onComplete }) {
  const containerRef = useRef(null)
  const topRef = useRef(null)
  const bottomRef = useRef(null)
  const isRunning = useRef(false)

  useEffect(() => {
    if (!active || isRunning.current || !containerRef.current) return

    isRunning.current = true
    const container = containerRef.current
    const top = topRef.current
    const bottom = bottomRef.current

    const tl = gsap.timeline({
      onComplete: () => {
        isRunning.current = false
      }
    })

    // Start with curtains open (off-screen)
    tl.set(container, { display: 'block' })
    tl.set(top, { yPercent: -100 })
    tl.set(bottom, { yPercent: 100 })

    // Close curtains over the 3D scene
    tl.to(top, {
      yPercent: 0,
      duration: 0.6,
      ease: 'power2.inOut'
    })
    tl.to(bottom, {
      yPercent: 0,
      duration: 0.6,
      ease: 'power2.inOut'
    }, '<')

    // Swap content while fully covered
    tl.add(() => {
      if (onComplete) onComplete()
    })

    // Brief pause so the new content mounts
    tl.to({}, { duration: 0.15 })

    // Open curtains to reveal portfolio
    tl.to(top, {
      yPercent: -100,
      duration: 0.7,
      ease: 'power3.inOut'
    })
    tl.to(bottom, {
      yPercent: 100,
      duration: 0.7,
      ease: 'power3.inOut'
    }, '<')

    tl.set(container, { display: 'none' })
  }, [active, onComplete])

  return (
    <div ref={containerRef} className="curtain-transition" style={{ display: 'none' }}>
      <div ref={topRef} className="curtain-transition__half curtain-transition__top" />
      <div ref={bottomRef} className="curtain-transition__half curtain-transition__bottom" />
    </div>
  )
}
