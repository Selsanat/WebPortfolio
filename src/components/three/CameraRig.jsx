import { useThree, useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import * as THREE from 'three'

export default function CameraRig({ zooming, onZoomComplete }) {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3(0.35, 1.1, 0))

  useEffect(() => {
    if (!zooming) return

    const tl = gsap.timeline({ onComplete: onZoomComplete })

    tl.to(camera.position, {
      x: 0.35,
      y: 1.1,
      z: 1.2,
      duration: 1.5,
      ease: 'power2.inOut'
    })

    tl.to(camera, {
      fov: 35,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: () => camera.updateProjectionMatrix()
    }, 0)

    tl.to(target.current, {
      y: 1.1,
      duration: 1.5,
      ease: 'power2.inOut'
    }, 0)

    return () => tl.kill()
  }, [zooming, camera, onZoomComplete])

  useFrame(() => {
    camera.lookAt(target.current)
  })

  return null
}
