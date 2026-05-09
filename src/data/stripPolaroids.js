// Polaroid strip above envelope — pulls from synced gallery (avoid early duplicate screenshots).
import { galleryFiles } from "./galleryFiles.generated"

const realPhotos = galleryFiles.filter(f => !f.includes("mom-01") && !f.includes("mom-02") && !f.includes("mom-03") && !f.includes("mom-04"));

function pathAt(index) {
  const i = Math.max(0, Math.min(index, realPhotos.length - 1))
  return `/media/photos/${realPhotos[i]}`
}

/** Zero-based indices into realPhotos */
const INDICES = [0, 8, 15]

export const stripPolaroids = [
  { src: pathAt(INDICES[0]), label: "My heart 💕" },
  { src: pathAt(INDICES[1]), label: "For you 🌷" },
  { src: pathAt(INDICES[2]), label: "Always 🌸" },
]
