import type { Port } from "@/lib/ports/schema";

export const beatTheBeatRhythmParadiseQilinRecomp: Port = {
  schema: "port",
  id: "beat-the-beat-rhythm-paradise-qilin-recomp",
  title: "Beat the Beat: Rhythm Paradise (Qilin Recomp)",
  game: "Beat the Beat: Rhythm Paradise",
  developers: ["Qilin1066"],
  publisher: "Nintendo",
  originalYear: 2011,
  portType: "recompilation",
  genre: "music",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos", "ios"],
  status: "beta",
  release: { version: "0.19.2", date: "2026-12-08" },
  sources: ["https://github.com/Qilin1066/RhythmHeavenFever--QilinRecomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Wii"],
  summary:
    "Beat the Beat: Rhythm Paradise is a 2011 music video game published by Nintendo for Wii.",
  summaryEs: "Beat the Beat: Rhythm Paradise es un videojuego de música de 2011 publicado por Nintendo para Wii.",
  notes: "Fan-made recompilation of Beat the Beat: Rhythm Paradise. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Beat the Beat: Rhythm Paradise. Requiere tu propia copia del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Boxarts/Beat%20the%20Beat%20-%20Rhythm%20Paradise%20(Europe,%20Australia)%20(En,Fr,De,Es,It).png",
    alt: "Beat the Beat: Rhythm Paradise (box art)",
    credit: "libretro",
  },
};
