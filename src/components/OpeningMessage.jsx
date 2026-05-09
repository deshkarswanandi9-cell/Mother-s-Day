import { motion } from "framer-motion"

export default function OpeningMessage() {
  return (
    <section id="opening-message" className="section shell">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="wish-card-ref"
      >
        <span className="wish-bh" aria-hidden>
          💗
        </span>
        <h2 className="wish-h2-ref">To the Most Beautiful Soul I Know</h2>
        {/* [YOUR MESSAGE HERE] Edit the paragraphs below */}
        <p className="wish-p-ref">
          In every laugh, every warm embrace, every quiet sacrifice — you have been my entire world.
          Words feel too small to carry all that I feel for you, Mama.
        </p>
        <p className="wish-p-ref">
          You are the reason I know what love truly looks like. You are my first home, my greatest comfort,
          my forever safe place.
        </p>
        <p className="wish-p-ref">
          On this Mother&apos;s Day, I want you to know — I love you more than the stars in the sky,
          more than all the tulips in the world. 🌷
        </p>
        <span className="wish-sig">— With all my love, forever yours ❤️</span>
      </motion.div>
    </section>
  )
}
