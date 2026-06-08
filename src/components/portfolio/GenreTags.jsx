import './GenreTags.css'

/* Renders the skim line, e.g. "3D · MMORPG · Multiplayer · Made for RIVRS". */
export default function GenreTags({ tags, variant = 'card' }) {
  if (!tags || tags.length === 0) return null
  return (
    <p className={`genre-tags genre-tags--${variant}`}>
      {tags.map((tag, i) => (
        <span className="genre-tags__tag" key={tag}>
          {tag}
          {i < tags.length - 1 && <span className="genre-tags__sep" aria-hidden="true">·</span>}
        </span>
      ))}
    </p>
  )
}
