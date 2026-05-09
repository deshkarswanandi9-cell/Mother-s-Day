import { motion } from "framer-motion"

const resolveVideoPath = (filename) => `/media/videos/${filename}`
const resolvePosterPath = (filename) => `/media/photos/${filename}`
const fallbackPoster = (id) => `https://picsum.photos/seed/video-${id}/1200/700`

export default function VideoSection({ videos = [] }) {
  if (!videos.length) return null

  return (
    <section className="section shell">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Moments in Motion</h2>
        <p className="section-subtitle">The laughter and voices I always want to keep.</p>
      </motion.div>

      <div className="video-grid">
        {videos.map((video, i) => (
          <motion.article
            key={video.id}
            className="video-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
          >
            <video
              controls
              preload="none"
              poster={resolvePosterPath(video.poster)}
              className="video-player"
              playsInline
              onError={(event) => {
                event.currentTarget.poster = fallbackPoster(video.id)
              }}
            >
              <source src={resolveVideoPath(video.filename)} type="video/mp4" />
              Your browser does not support this video.
            </video>
            <div className="video-copy">
              <h3>{video.title}</h3>
              <p>{video.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
