import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import OpeningMessage from "./components/OpeningMessage"
import PhotoGallery from "./components/PhotoGallery"
import VideoSection from "./components/VideoSection"
import ReasonsCarousel from "./components/ReasonsCarousel"
import Timeline from "./components/Timeline"
import FinalMessage from "./components/FinalMessage"
import MusicToggle from "./components/MusicToggle"
import AmbientOrbs from "./components/AmbientOrbs"
import FallingPetals from "./components/FallingPetals"
import LoveLetterLanding from "./components/LoveLetterLanding"
import FeelingsCounters from "./components/FeelingsCounters"
import { photos } from "./data/photos"
import { videos } from "./data/videos"
import { reasons } from "./data/reasons"
import { timeline } from "./data/timeline"

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false)
  const [showScrollContent, setShowScrollContent] = useState(false)

  useEffect(() => {
    if (!envelopeOpen) {
      setShowScrollContent(false)
      return
    }
    const timer = window.setTimeout(() => setShowScrollContent(true), 920)
    return () => window.clearTimeout(timer)
  }, [envelopeOpen])

  return (
    <>
      <AmbientOrbs />
      <FallingPetals />

      <div className="app-layout-ref">
        <LoveLetterLanding open={envelopeOpen} onToggle={() => setEnvelopeOpen((o) => !o)} />

        <AnimatePresence>
          {showScrollContent ? (
            <motion.main
              key="below-fold"
              className="ref-main-below overflow-x-clip relative z-layout"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.85 }}
            >
              <FeelingsCounters />
              <PhotoGallery photos={photos} />
              <VideoSection videos={videos} />
              <ReasonsCarousel reasons={reasons} />
              <Timeline timeline={timeline} />
              <FinalMessage />
              <MusicToggle />
            </motion.main>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  )
}
