import { useGLTF } from '@react-three/drei'
import { useState, useRef, useEffect, useMemo } from 'react'
import { gsap } from 'gsap'
import * as THREE from 'three'
import { useArcadeScreen } from '../../hooks/useArcadeScreen'

export default function ArcadeCabinet({ onClick, powered, showPrompt, onPowerOnComplete }) {
  const { scene } = useGLTF('/models/arcade-cabinet.glb')
  const [hovered, setHovered] = useState(false)
  const groupRef = useRef()
  const screenMeshRef = useRef(null)
  const screenMaterial = useRef(null)

  const clonedScene = useMemo(() => scene.clone(true), [scene])

  const { texture } = useArcadeScreen({
    active: showPrompt || powered
  })

  useEffect(() => {
    clonedScene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        if (child.name === 'defaultMaterial') {
          // Remap UVs to cover 0→1 based on bounding box
          const geo = child.geometry
          geo.computeBoundingBox()
          const bb = geo.boundingBox
          const uvAttr = geo.getAttribute('uv')
          const posAttr = geo.getAttribute('position')
          if (posAttr && uvAttr) {
            const size = new THREE.Vector3()
            bb.getSize(size)
            for (let i = 0; i < posAttr.count; i++) {
              const x = posAttr.getX(i)
              const y = posAttr.getY(i)
              const u = (x - bb.min.x) / size.x
              const v = (y - bb.min.y) / size.y
              uvAttr.setXY(i, u, v)
            }
            uvAttr.needsUpdate = true
          }

          child.material = child.material.clone()
          child.material.color = new THREE.Color('#000000')
          child.material.emissive = new THREE.Color('#ffffff')
          child.material.emissiveIntensity = 0
          child.material.map = null
          child.material.emissiveMap = null
          screenMeshRef.current = child
          screenMaterial.current = child.material
        }
      }
    })
  }, [clonedScene])

  useEffect(() => {
    if (!texture || !screenMaterial.current) return
    screenMaterial.current.emissiveMap = texture
    screenMaterial.current.needsUpdate = true
  }, [texture])

  useEffect(() => {
    if (!showPrompt || !screenMaterial.current) return
    gsap.to(screenMaterial.current, {
      emissiveIntensity: 2.5,
      duration: 1.0,
      ease: 'power2.out'
    })
  }, [showPrompt])

  useEffect(() => {
    if (!powered) return
    if (!screenMaterial.current) {
      const timer = setTimeout(() => {
        if (onPowerOnComplete) onPowerOnComplete()
      }, 400)
      return () => clearTimeout(timer)
    }

    const mat = screenMaterial.current
    const tl = gsap.timeline({
      onComplete: () => {
        if (onPowerOnComplete) onPowerOnComplete()
      }
    })

    tl.to(mat, { emissiveIntensity: 2, duration: 0.08 })
    tl.to(mat, { emissiveIntensity: 0.3, duration: 0.06 })
    tl.to(mat, { emissiveIntensity: 2, duration: 0.08 })
    tl.to(mat, { emissiveIntensity: 0.3, duration: 0.06 })
    tl.to(mat, { emissiveIntensity: 2.5, duration: 0.12 })

    return () => tl.kill()
  }, [powered, onPowerOnComplete])

  return (
    <group
      ref={groupRef}
      scale={0.004}
      position={[0.35, -0.15, 0.45]}
      onClick={onClick}
      onPointerOver={() => {
        setHovered(true)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = 'auto'
      }}
    >
      <primitive object={clonedScene} />
    </group>
  )
}

useGLTF.preload('/models/arcade-cabinet.glb')
