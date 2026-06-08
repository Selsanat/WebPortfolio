import { useState, useCallback } from 'react'

export function useAppState() {
  const [state, setState] = useState('loading')

  const setLoaded = useCallback(() => setState('intro'), [])
  const triggerClick = useCallback(() => setState('power-on'), [])
  const startZoom = useCallback(() => setState('zooming'), [])
  const showPortfolio = useCallback(() => setState('portfolio'), [])
  const skipIntro = useCallback(() => setState('portfolio'), [])

  return { state, setLoaded, triggerClick, startZoom, showPortfolio, skipIntro }
}
