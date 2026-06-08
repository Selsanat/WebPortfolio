import { useRef, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function useArcadeScreen({ active = false }) {
  const canvasRef = useRef(null)
  const textureRef = useRef(null)
  const bootTimeRef = useRef(0)
  const wasActive = useRef(false)
  const fontReady = useRef(false)
  const [texture, setTexture] = useState(null)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    canvasRef.current = canvas

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    textureRef.current = tex
    setTexture(tex)

    document.fonts.load('20px "Press Start 2P"').then(() => {
      fontReady.current = true
    })
    setTimeout(() => { fontReady.current = true }, 2000)

    return () => { tex.dispose() }
  }, [])

  useFrame((_, delta) => {
    if (!canvasRef.current || !textureRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const w = canvas.width
    const h = canvas.height

    ctx.fillStyle = '#000000'
    ctx.fillRect(0, 0, w, h)

    if (!active) {
      wasActive.current = false
      bootTimeRef.current = 0
      textureRef.current.needsUpdate = true
      return
    }

    if (!wasActive.current) {
      wasActive.current = true
      bootTimeRef.current = 0
    }
    bootTimeRef.current += delta
    const bt = bootTimeRef.current

    // === BOOT PHASE 1 : Ligne blanche horizontale qui s'ouvre (0 → 0.3s) ===
    if (bt < 0.3) {
      const p = bt / 0.3
      const lineH = Math.max(1, p * h)
      const yStart = (h - lineH) / 2
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, yStart, w, lineH)
      textureRef.current.needsUpdate = true
      return
    }

    // === BOOT PHASE 2 : Flash blanc qui fade (0.3 → 0.6s) ===
    if (bt < 0.6) {
      const p = (bt - 0.3) / 0.3
      const b = Math.round(255 * (1 - p * p))
      ctx.fillStyle = `rgb(${b}, ${b}, ${b})`
      ctx.fillRect(0, 0, w, h)
      textureRef.current.needsUpdate = true
      return
    }

    // === BOOT PHASE 3 : Noise/static (0.6 → 0.9s) ===
    if (bt < 0.9) {
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 4) {
          const v = Math.random() * 100
          ctx.fillStyle = `rgb(${v}, ${v}, ${v})`
          ctx.fillRect(x, y, 4, 2)
        }
      }
      textureRef.current.needsUpdate = true
      return
    }

    // === ÉCRAN ARCADE ALLUMÉ ===
    const t = bt - 0.9

    const font = fontReady.current ? '"Press Start 2P", monospace' : 'monospace'
    const gold = '#FFB000'
    const white = '#ffffff'

    // Fond noir profond
    ctx.fillStyle = '#050505'
    ctx.fillRect(0, 0, w, h)

    // Bordure arcade dorée
    ctx.strokeStyle = gold
    ctx.lineWidth = 2
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.strokeStyle = `${gold}44`
    ctx.lineWidth = 1
    ctx.strokeRect(14, 14, w - 28, h - 28)

    // "PRESS START" — gros et clignotant
    const showText = (t % 1.0) < 0.65

    if (showText) {
      ctx.save()
      ctx.font = `20px ${font}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.shadowColor = gold
      ctx.shadowBlur = 12
      ctx.fillStyle = gold
      ctx.fillText('PRESS', w / 2, h / 2 - 16)
      ctx.fillText('START', w / 2, h / 2 + 16)
      // Double pass pour intensifier le glow
      ctx.shadowBlur = 4
      ctx.fillText('PRESS', w / 2, h / 2 - 16)
      ctx.fillText('START', w / 2, h / 2 + 16)
      ctx.restore()
    }

    // "INSERT COIN" en bas — clignotement décalé
    const showCoin = ((t + 0.5) % 0.9) < 0.55
    if (showCoin) {
      ctx.save()
      ctx.font = `8px ${font}`
      ctx.textAlign = 'center'
      ctx.shadowColor = white
      ctx.shadowBlur = 4
      ctx.fillStyle = white
      ctx.fillText('- INSERT COIN -', w / 2, h - 30)
      ctx.restore()
    }

    // Étoiles décoratives qui pulsent
    ctx.save()
    ctx.font = `10px sans-serif`
    ctx.fillStyle = gold
    const stars = [[30, 30], [w - 30, 30], [30, h - 30], [w - 30, h - 30]]
    stars.forEach(([sx, sy], i) => {
      if (((t * 1.5 + i * 0.3) % 1.0) < 0.6) {
        ctx.fillText('✦', sx, sy)
      }
    })
    ctx.restore()

    // Ligne de scan subtile (lente, discrète)
    const scanY = (t * 30) % h
    ctx.fillStyle = 'rgba(255, 176, 0, 0.03)'
    ctx.fillRect(0, scanY, w, 3)

    // Scanlines très légères
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)'
    for (let y = 0; y < h; y += 3) {
      ctx.fillRect(0, y, w, 1)
    }

    textureRef.current.needsUpdate = true
  })

  return { texture, canvasRef }
}
