import type { Port } from "@/lib/ports/schema";

export const GtAdvance3ProConceptRacing: Port = {
  schema: "port",
  id: "gt-advance-3-pro-concept-racing",
  title: "GT Advance 3: Pro Concept Racing",
  game: "GT Advance 3: Pro Concept Racing",
  developers: ["722rsr"],
  publisher: "THQ",
  originalYear: 2002,
  portType: "decompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/722rsr/gtadv3-decomp"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/GT%20Advance%203%20-%20Pro%20Concept%20Racing%20(USA).png",
      alt: "GT Advance 3: Pro Concept Racing gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/58/GT3_Cover_Art.JPG",
    alt: "GT Advance 3: Pro Concept Racing (cover)",
    credit: "Wikipedia",
  },
  summary: "GT Advance 3: Pro Concept Racing is a racing game developed by MTO and published by THQ for the Game Boy Advance. It is the sequel to GT Advance 2: Rally Racing, based heavily on the gameplay from GT Advance Championship Racing, and the third game in the GT Advance series.",
  summaryEs: "GT Advance 3: Pro Concept Racing, conocido en Japón como Advance GT 2 , es un videojuego de carreras desarrollado por MTO y publicado por Kemco en Japón y por THQ en el resto del mundo para Game Boy Advance. Es la secuela de GT Advance 2: Rally Racing, basada en gran medida en la jugabilidad de GT Advance Championship Racing, y el cuarto juego de la serie GT tercer juego de la subserie GT Advance.",
  notes: "Decompilation of GT Advance 3: Pro Concept Racing (Other).",
  notesEs: "Decompilación de GT Advance 3: Pro Concept Racing (Other).",
};
