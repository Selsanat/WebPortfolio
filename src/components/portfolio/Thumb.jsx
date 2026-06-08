import './Thumb.css'

/**
 * A consistent image frame used across cards and the featured project.
 *
 * The trick that fixes ugly crops: a blurred copy of the image fills the
 * background, while the real image sits on top with `object-fit`.
 *  - fit="cover"   → landscape screenshots fill the frame (backdrop hidden).
 *  - fit="contain" → portrait posters / logos show in full, the blurred
 *    backdrop fills the empty sides instead of leaving dead bars.
 *
 * When there is no image yet, a tidy "coming soon" placeholder is shown.
 */
export default function Thumb({ src, alt = '', fit = 'cover', className = '', ratio }) {
  const style = ratio ? { aspectRatio: ratio } : undefined

  if (!src) {
    return (
      <div className={`thumb thumb--empty ${className}`} style={style} aria-hidden="true">
        <span className="thumb__placeholder">Visuals coming soon</span>
      </div>
    )
  }

  return (
    <div className={`thumb thumb--${fit} ${className}`} style={style}>
      <div className="thumb__bg" style={{ backgroundImage: `url("${src}")` }} aria-hidden="true" />
      <img className="thumb__img" src={src} alt={alt} loading="lazy" />
    </div>
  )
}
