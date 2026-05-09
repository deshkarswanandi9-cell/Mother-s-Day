import { motion } from "framer-motion"

const resolvePhotoPath = (filename) => `/media/photos/${filename}`

export default function Timeline({ timeline }) {
  return (
    <section className="section shell">
      <h2 className="section-title">Our Story</h2>
      <p className="section-subtitle">Milestones stitched together by your love.</p>

      <div className="timeline">
        {timeline.map((entry, index) => (
          <motion.article
            key={`${entry.year}-${entry.title}`}
            className="timeline-item"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: index * 0.05 }}
          >
            <span className="timeline-year">{entry.year}</span>
            <div className="timeline-card">
              {entry.photo ? (
                <img
                  src={resolvePhotoPath(entry.photo)}
                  alt={entry.title}
                  loading="lazy"
                  className="timeline-photo"
                  onError={(event) => {
                    event.currentTarget.removeAttribute("src")
                  }}
                />
              ) : null}
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
