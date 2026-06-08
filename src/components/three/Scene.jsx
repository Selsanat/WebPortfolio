import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import Room from './Room'
import ArcadeCabinet from './ArcadeCabinet'
import RoomLights from './RoomLights'
import CameraRig from './CameraRig'

const isMobile = window.matchMedia('(max-width: 768px)').matches

export default function Scene({ appState, onCabinetClick, onPowerOnComplete, onZoomComplete }) {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 5], fov: 50 }}
      shadows
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      gl={{ antialias: !isMobile }}
      style={{ position: 'fixed', inset: 0, cursor: appState === 'intro' ? 'pointer' : 'default' }}
      // Clic dans le vide (en dehors de tout mesh) : declenche aussi la sequence,
      // pour qu'on puisse cliquer n'importe ou dans la salle, pas seulement sur la borne.
      onPointerMissed={appState === 'intro' ? onCabinetClick : undefined}
    >
      <color attach="background" args={['#0a0a0a']} />
      <Room />
      <RoomLights />
      <ArcadeCabinet
        onClick={appState === 'intro' ? onCabinetClick : undefined}
        powered={appState === 'power-on' || appState === 'zooming'}
        showPrompt={appState === 'intro'}
        onPowerOnComplete={onPowerOnComplete}
      />
      <CameraRig
        zooming={appState === 'zooming'}
        onZoomComplete={onZoomComplete}
      />
      <EffectComposer>
        <Bloom intensity={0.6} luminanceThreshold={0.6} mipmapBlur radius={0.4} />
        <Vignette darkness={0.6} offset={0.3} />
      </EffectComposer>
    </Canvas>
  )
}
