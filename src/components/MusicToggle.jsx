import { useRef, useState } from "react"

export default function MusicToggle() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }

    try {
      await audio.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} loop preload="none">
        <source src="/media/audio/background.mp3" type="audio/mpeg" />
      </audio>

      <button type="button" className="music-toggle" onClick={toggleMusic} aria-pressed={playing}>
        {playing ? "Pause Music" : "Play Music"}
      </button>
    </>
  )
}
