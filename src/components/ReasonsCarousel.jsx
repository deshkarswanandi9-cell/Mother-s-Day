import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

export default function ReasonsCarousel({ reasons }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % reasons.length)
    }, 3500)
    return () => window.clearInterval(id)
  }, [reasons.length])

  return (
    <section className="section shell">
      <h2 className="section-title">A Hundred Reasons</h2>
      <p className="section-subtitle">Ten placeholders now, a hundred from your heart later.</p>

      <div className="reason-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={reasons[index]}
            className="reason-card"
            initial={{ opacity: 0, x: 45, rotateY: -18 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: -45, rotateY: 18 }}
            transition={{ duration: 0.55 }}
          >
            <p>{reasons[index]}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
