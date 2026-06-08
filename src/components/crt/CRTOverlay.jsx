import './CRTOverlay.css'

export default function CRTOverlay({ enabled = true }) {
  if (!enabled) return null
  return (
    <div className="crt-overlay" aria-hidden="true">
      <div className="crt-scanlines" />
      <div className="crt-vignette" />
      <div className="crt-bezel" />
    </div>
  )
}
