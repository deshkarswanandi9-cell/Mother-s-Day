import { motion } from "framer-motion"

const resolvePhotoPath = (filename) => `/media/photos/${filename}`

export default function PhotoGallery({ photos }) {
  return (
    <section className="section shell">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Our Memories</h2>
        <p className="section-subtitle">Little frames of a love that raised me.</p>
      </motion.div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <motion.article
            key={photo.id}
            className={`gallery-card card-${(index % 6) + 1}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
          >
            <img
              src={resolvePhotoPath(photo.filename)}
              alt={photo.caption}
              loading="lazy"
              className="gallery-image"
              onError={(event) => {
                event.currentTarget.alt = ""
                event.currentTarget.removeAttribute("src")
              }}
            />
            <div className="gallery-overlay">
              <p>{photo.caption}</p>
              <span>{photo.year}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
