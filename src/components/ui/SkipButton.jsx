import { useState, useEffect } from 'react'
import './SkipButton.css'

export default function SkipButton({ onClick }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <button className="skip-button" onClick={onClick}>
      Skip intro →
    </button>
  )
}
