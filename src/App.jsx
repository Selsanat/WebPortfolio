import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react'
import Portfolio from './components/portfolio/Portfolio'
import CRTOverlay from './components/crt/CRTOverlay'
import GlitchTransition from './components/ui/GlitchTransition'
import SkipButton from './components/ui/SkipButton'
import ClickPrompt from './components/ui/ClickPrompt'
import LoadingScreen from './components/ui/LoadingScreen'
import { useAppState } from './hooks/useAppState'

const Scene = lazy(() => import('./components/three/Scene'))

function App() {
  const { state, setLoaded, triggerClick, startZoom, showPortfolio, skipIntro } = useAppState()
  const [glitchActive, setGlitchActive] = useState(false)
  const transitionTarget = useRef(null)

  const [crtEnabled, setCrtEnabled] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    const saved = localStorage.getItem('crt-enabled')
    return saved !== null ? saved === 'true' : true
  })

  const isMobile = window.matchMedia('(max-width: 768px)').matches

  useEffect(() => {
    localStorage.setItem('crt-enabled', String(crtEnabled))
  }, [crtEnabled])

  const handleLoaded = useCallback(() => {
    setLoaded()
  }, [setLoaded])

  const handleCabinetClick = useCallback(() => {
    triggerClick()
  }, [triggerClick])

  const handlePowerOnComplete = useCallback(() => {
    startZoom()
  }, [startZoom])

  const handleZoomComplete = useCallback(() => {
    transitionTarget.current = 'zoom'
    setGlitchActive(true)
  }, [])

  const handleSkip = useCallback(() => {
    transitionTarget.current = 'skip'
    setGlitchActive(true)
  }, [])

  const handleTransitionComplete = useCallback(() => {
    if (transitionTarget.current === 'zoom') {
      showPortfolio()
    } else {
      skipIntro()
    }
    transitionTarget.current = null
  }, [showPortfolio, skipIntro])

  if (isMobile) {
    return (
      <>
        {state === 'loading' && <LoadingScreen onLoaded={() => skipIntro()} />}
        <Portfolio crtEnabled={crtEnabled} onToggleCrt={() => setCrtEnabled(prev => !prev)} />
        <CRTOverlay enabled={crtEnabled} />
      </>
    )
  }

  return (
    <>
      {state !== 'portfolio' && (
        <>
          {state === 'loading' && <LoadingScreen onLoaded={handleLoaded} />}
          <Suspense fallback={null}>
            <Scene
              appState={state}
              onCabinetClick={handleCabinetClick}
              onPowerOnComplete={handlePowerOnComplete}
              onZoomComplete={handleZoomComplete}
            />
          </Suspense>
          {(state === 'loading' || state === 'intro') && (
            <SkipButton onClick={handleSkip} />
          )}
          {state === 'intro' && <ClickPrompt visible={true} />}
        </>
      )}

      {state === 'portfolio' && (
        <>
          <Portfolio crtEnabled={crtEnabled} onToggleCrt={() => setCrtEnabled(prev => !prev)} />
          <CRTOverlay enabled={crtEnabled} />
        </>
      )}

      <GlitchTransition
        active={glitchActive}
        onComplete={handleTransitionComplete}
      />
    </>
  )
}

export default App
