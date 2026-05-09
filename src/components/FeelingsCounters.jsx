import { useState } from "react"

function burstParticles(clientX, clientY) {
  const colors = ["#c94466", "#e8758a", "#ffd0a0", "#90b870", "#ffe0b0", "#f9c0cc"]
  for (let i = 0; i < 14; i += 1) {
    const bit = document.createElement("div")
    bit.className = "tiny-confetti"
    bit.setAttribute("aria-hidden", "true")
    bit.style.cssText = [
      `background:${colors[(Math.random() * colors.length) | 0]}`,
      `left:${clientX + (Math.random() - 0.5) * 140}px`,
      `top:${clientY + (Math.random() - 0.5) * 50}px`,
      `width:${5 + Math.random() * 6}px`,
      `height:${5 + Math.random() * 6}px`,
      `border-radius:${Math.random() > 0.5 ? "50%" : "2px"}`,
      `animation-delay:${Math.random() * 0.2}s`,
    ].join(";")
    document.body.appendChild(bit)
    setTimeout(() => bit.remove(), 1600)
  }
}

export default function FeelingsCounters() {
  const [loves, setLoves] = useState(0)
  const [misses, setMisses] = useState(0)

  return (
    <section className="section shell feelings-section-ref">
      <div className="feelings-grid">
        <article className="fcard-feel">
          <span className="fcard-em">❤️</span>
          <span className="fcard-cnt">{loves}</span>
          <span className="fcard-lbl">little waves of love I sent you today</span>
          <button
            type="button"
            className="fbtn-feel"
            onClick={(e) => {
              burstParticles(e.clientX, e.clientY)
              setLoves((x) => x + 1)
            }}
          >
            + Send a Love
          </button>
        </article>
        <article className="fcard-feel">
          <span className="fcard-em">🥺</span>
          <span className="fcard-cnt">{misses}</span>
          <span className="fcard-lbl">times I&apos;ve missed you today</span>
          <button
            type="button"
            className="fbtn-feel"
            onClick={(e) => {
              burstParticles(e.clientX, e.clientY)
              setMisses((x) => x + 1)
            }}
          >
            + I Miss You
          </button>
        </article>
      </div>
    </section>
  )
}
