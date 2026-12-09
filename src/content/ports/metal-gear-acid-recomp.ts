import type { Port } from "@/lib/ports/schema";

export const metalGearAcidRecomp: Port = {
  schema: "port",
  id: "metal-gear-acid-recomp",
  title: "Metal Gear Acid (Recomp)",
  game: "Metal Gear Acid",
  developers: ["Tzeentchnet"],
  publisher: "Konami",
  originalYear: 2004,
  portType: "recompilation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.3.0", date: "2026-12-02" },
  sources: ["https://github.com/Tzeentchnet/MetalGearAcid-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation Portable"],
  summary:
    "Metal Gear Acid is a 2004 strategy video game published by Konami for PlayStation Portable.",
  summaryEs: "Metal Gear Acid es un videojuego de estrategia de 2004 publicado por Konami para PlayStation Portable.",
  notes: "Fan-made recompilation of Metal Gear Acid. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Metal Gear Acid. Requiere tu propia copia del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/f/f4/Metal_Gear_Acid_Coverart.png",
    alt: "Metal Gear Acid (box art)",
    credit: "Wikipedia",
  },
};
