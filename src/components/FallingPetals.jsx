import { useEffect } from "react"

const COLORS = ["#e8a0b0", "#f9c0cc", "#fde0e8", "#c94466", "#90b870", "#f0b0b8", "#ffd8e0"]

export default function FallingPetals() {
  useEffect(() => {
    const created = []
    for (let i = 0; i < 32; i += 1) {
      const p = document.createElement("div")
      p.className = "fall-petal"
      p.setAttribute("aria-hidden", "true")
      const w = 8 + Math.random() * 14
      const h = w * 1.6
      const br =
        Math.random() > 0.5 ? "50% 50% 50% 0" : "40% 60% 60% 40% / 50% 50% 70% 30%"
      p.style.cssText = [
        `left:${Math.random() * 100}vw`,
        `width:${w}px`,
        `height:${h}px`,
        `background:${COLORS[(Math.random() * COLORS.length) | 0]}`,
        `border-radius:${br}`,
        `animation-duration:${10 + Math.random() * 14}s`,
        `animation-delay:${Math.random() * 14}s`,
        `transform:rotate(${Math.random() * 360}deg)`,
      ].join(";")
      document.body.appendChild(p)
      created.push(p)
    }
    return () => {
      created.forEach((node) => node.remove())
    }
  }, [])
  return null
}
