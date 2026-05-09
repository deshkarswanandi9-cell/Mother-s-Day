import { motion } from "framer-motion"
import { featuredFinalBgFile } from "../data/featured.generated"

export default function FinalMessage() {
  const bgUrl = `/media/photos/${featuredFinalBgFile}`

  return (
    <section
      className="final-section"
      style={{
        backgroundImage: `linear-gradient(rgba(86, 23, 61, 0.5), rgba(86, 23, 61, 0.82)), url(${bgUrl})`,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="final-copy"
      >
        <p>My first home was your heart. My forever home still is.</p>
        <span className="heart" aria-hidden="true">
          ❤
        </span>
      </motion.div>
    </section>
  )
}
