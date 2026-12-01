import type { Port } from "@/lib/ports/schema";

export const JetForceGemini: Port = {
  schema: "port",
  id: "jet-force-gemini",
  title: "Jet Force Gemini",
  game: "Jet Force Gemini",
  developers: ["Ryan-Myers"],
  publisher: "Rare Ltd.",
  originalYear: 1999,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Ryan-Myers/Jet-Force-Gemini"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Jet%20Force%20Gemini%20(USA).png",
      alt: "Jet Force Gemini gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/1a/Jet_Force_Gemini_box.jpg",
    alt: "Jet Force Gemini (box art)",
    credit: "Wikipedia",
  },
  summary: "Jet Force Gemini is a 1999 third-person shooter game developed and published by Rare for the Nintendo 64. The game follows the story of three members of a galactic law enforcement team as they try to stop a horde of drones led by an insectoid called Mizar. It features a single-player mode where the player must explore a galaxy and save Tribals, a race of survivors who have been enslaved and imprisoned by Mizar, and places strong emphasis on shooting large numbers of enemies while dodging their attacks.",
  summaryEs: "Jet Force Gemini es un juego de ciencia ficción de acción en tercera persona lanzado para Nintendo 64, desarrollado por Rare, apoyado por Nintendo y publicado por la misma el 11 de octubre de 1999. En la aventura, el jugador atraviesa numerosos y variados planetas eliminando hormigas alienígenas e intentando salvar una raza llamada Tribals, la cual ha sido esclavizada por Mizar, quien representa el enemigo final y líder del ejército de Drones.",
  notes: "Decompilation of Jet Force Gemini (Other).",
  notesEs: "Decompilación de Jet Force Gemini (Other).",
};
