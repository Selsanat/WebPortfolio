import './ProjectFacts.css'

/* Tiny inline icons (no dependency) keyed by fact type. */
const icons = {
  team: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  platform: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  duration: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15 14" />
    </svg>
  )
}

const order = ['team', 'platform', 'duration']

export default function ProjectFacts({ facts, variant = 'card' }) {
  if (!facts) return null
  const entries = order.filter((key) => facts[key])
  if (entries.length === 0) return null

  return (
    <ul className={`facts facts--${variant}`}>
      {entries.map((key) => (
        <li className="facts__item" key={key}>
          <span className="facts__icon" aria-hidden="true">{icons[key]}</span>
          <span className="facts__value">{facts[key]}</span>
        </li>
      ))}
    </ul>
  )
}
