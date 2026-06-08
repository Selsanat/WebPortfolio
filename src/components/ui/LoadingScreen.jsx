import { useState, useEffect } from 'react'
import './LoadingScreen.css'

export default function LoadingScreen({ onLoaded }) {
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    let frame
    let start = performance.now()
    const duration = 1200

    function tick() {
      const elapsed = performance.now() - start
      const p = Math.min(elapsed / duration, 1)
      setProgress(p * 100)

      if (p < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setFadeOut(true)
        setTimeout(() => {
          if (onLoaded) onLoaded()
        }, 500)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [onLoaded])

  return (
    <div className={`loading-screen ${fadeOut ? 'loading-screen--fade' : ''}`}>
      <div className="loading-screen__content">
        <div className="loading-screen__logo">LB</div>
        <div className="loading-screen__bar">
          <div
            className="loading-screen__fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
