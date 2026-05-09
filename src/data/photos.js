// Gallery list is driven by galleryFiles.generated.js (updated when you run scripts/sync-mom-photos.ps1).
import { galleryFiles } from "./galleryFiles.generated"

const CAPTIONS = [
  "Family selfie at the temple — matching tilaks, matching hearts.",
  "Our story, one frame at a time.",
  "Smiles so bright they could light up every room.",
  "You in your element — fearless, glamorous, joyous.",
  "You with your little ones — softness, strength, and forever love.",
  "Birthday giggles and confetti hugs.",
  "A night wrapped in fairy lights beside you.",
  "Thumbs-up to every adventure when you are by my side.",
  "Leap of happiness — gratitude for raising me unafraid.",
  "Tiny cakes and big happiness because of you.",
  "Three queens in ruby red — festive and fierce together.",
  "Holi color on our cheeks, joy in every laugh line.",
  "Another Holi selfie — chaotic, colorful, cherished.",
  "Flowers as lovely as every lesson you gifted me.",
  "Home gathers when you gather us — balloons, roses, warmth.",
  "Misty morning on a bench together — cozy and calm.",
  "Pastel twirls before a lavender sky of flowers.",
  "Snowy peaks reminded me how steady you stay for us.",
  "Three sarees against a blooming wall.",
  "Daughter squad energy under party lights.",
  "Soft dupattas, bright eyes, pure celebration.",
  "Selfies and sparkles at every shared milestone.",
  "Night lights on the trees, peace in your smile.",
  "Studio glow and couture confidence — that is you.",
  "Another frame of our forever team.",
  "More Holi joy — white kurtas, pink memories.",
  "One more moment I keep safe because you made it beautiful.",
  "Another frame I never want to forget.",
  "And one more — because one gallery could never be enough.",
]

const FALLBACK = Array.from({ length: 30 }, (_, i) => {
  const slot = String(i + 1).padStart(2, "0")
  return `mom-${slot}.png`
})

const EXCLUDED = ["mom-01.png", "mom-02.png", "mom-03.png", "mom-04.png"];

export const photos = (galleryFiles.length ? galleryFiles : FALLBACK)
  .map((filename, index) => ({
    id: index + 1,
    filename,
    caption: CAPTIONS[index] ?? "A memory I keep close.",
    year: "",
  }))
  .filter((p) => !EXCLUDED.includes(p.filename));
