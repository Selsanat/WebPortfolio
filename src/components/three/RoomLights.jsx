import { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function RoomLights() {
  const spotRef = useRef()

  useEffect(() => {
    if (spotRef.current) {
      spotRef.current.target.position.set(0, 1, 0)
      spotRef.current.target.updateMatrixWorld()
    }
  }, [])

  return (
    <>
      <ambientLight intensity={0.05} color="#fff5e6" />
      <spotLight
        ref={spotRef}
        position={[0, 6, 2]}
        angle={0.4}
        penumbra={0.6}
        intensity={100}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.001}
      />
    </>
  )
}
