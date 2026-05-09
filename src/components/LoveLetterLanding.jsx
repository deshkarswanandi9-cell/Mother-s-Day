import OpeningMessage from "./OpeningMessage"
import { stripPolaroids } from "../data/stripPolaroids"

export default function LoveLetterLanding({ open, onToggle }) {
  return (
    <div className="ref-page-shell">
      <header className="ref-header-ref">
        <p className="ref-sub-script">A special message, just for you ✨</p>
        <h1 className="ref-title-ref">
          Happy <span className="pop-word">Mother&apos;s</span> Day
        </h1>
        <p className="ref-sub-script">🌷 with every piece of my heart 🌷</p>
      </header>

      <div className="env-section-ref">
        <p className="hint-text-ref">
          {open ? "💌 A little something from the heart…" : "✨ Open the envelope for a surprise! ✨"}
        </p>

        <div className={`photo-strip-ref ${open ? "visible" : ""}`}>
          {stripPolaroids.map((slot) => (
            <figure key={slot.label} className="pcard-ref">
              <img src={slot.src} alt={slot.label} />
              <figcaption className="plabel-ref">{slot.label}</figcaption>
            </figure>
          ))}
        </div>

        <div className="env-box-ref">
          <div className={`envelope-real ${open ? "open" : ""}`}>
            <div className="env-body-ref" />
          </div>
        </div>

        {open && <OpeningMessage />}

        <button type="button" className="toggle-env-btn" onClick={onToggle}>
          {open ? "📩 Close Envelope" : "💌 Open Envelope"}
        </button>
      </div>
    </div>
  )
}
