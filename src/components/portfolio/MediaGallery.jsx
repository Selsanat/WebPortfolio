import { useState } from 'react'
import './MediaGallery.css'

// A single media item: either an image, or a video that only downloads
// once the visitor clicks play (preload="none" + poster keeps mobile light).
function MediaItem({ item }) {
  const [playing, setPlaying] = useState(false)

  if (item.type === 'video') {
    if (playing) {
      return (
        <div className="media-item media-item--video">
          {/* autoPlay + controls: the click that set playing=true counts as the
              user gesture, so mobile browsers allow playback with sound off. */}
          <video
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            preload="auto"
          />
        </div>
      )
    }

    return (
      <button
        type="button"
        className="media-item media-item--video media-item--poster"
        onClick={() => setPlaying(true)}
        aria-label={`Play video: ${item.alt || 'gameplay'}`}
        style={item.poster ? { backgroundImage: `url(${item.poster})` } : undefined}
      >
        <span className="media-item__play" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </button>
    )
  }

  return (
    <div className="media-item media-item--image">
      <img src={item.src} alt={item.alt || ''} loading="lazy" />
    </div>
  )
}

export default function MediaGallery({ media }) {
  if (!media || media.length === 0) return null

  return (
    <div className={`media-gallery media-gallery--count-${media.length}`}>
      {media.map((item) => (
        <MediaItem key={item.src} item={item} />
      ))}
    </div>
  )
}
