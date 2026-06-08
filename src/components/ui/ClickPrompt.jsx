import './ClickPrompt.css'

export default function ClickPrompt({ visible = true }) {
  if (!visible) return null

  return (
    <div className="click-prompt" aria-hidden="true">
      <div className="click-prompt__top">
        <p className="click-prompt__name">LEANDRO BENITES</p>
        <div className="click-prompt__line" />
        <p className="click-prompt__role">GAMEPLAY PROGRAMMER</p>
      </div>

      <p className="click-prompt__action">&lt; CLICK TO CONTINUE &gt;</p>
    </div>
  )
}
