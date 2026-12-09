import type { Port } from "@/lib/ports/schema";

export const farCryInstinctsEvolutionRecomp: Port = {
  schema: "port",
  id: "far-cry-instincts-evolution-recomp",
  title: "Far Cry Instincts Evolution (Recomp)",
  game: "Far Cry Instincts Evolution",
  developers: ["bassobr"],
  publisher: "Ubisoft",
  originalYear: 2006,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.0", date: "2026-11-16" },
  sources: ["https://github.com/bassobr/Far-Cry-Instincts-Evolution-Recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox"],
  summary:
    "Far Cry Instincts Evolution is a 2006 shooter video game published by Ubisoft for Xbox.",
  summaryEs: "Far Cry Instincts Evolution es un videojuego de disparos de 2006 publicado por Ubisoft para Xbox.",
  notes: "Fan-made recompilation of Far Cry Instincts Evolution. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Far Cry Instincts Evolution. Requiere tu propia copia del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Boxarts/Far%20Cry%20Instincts%20-%20Evolution%20(USA).png",
    alt: "Far Cry Instincts Evolution (box art)",
    credit: "libretro",
  },
};
