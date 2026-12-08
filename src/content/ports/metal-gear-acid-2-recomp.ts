import type { Port } from "@/lib/ports/schema";

export const metalGearAcid2Recomp: Port = {
  schema: "port",
  id: "metal-gear-acid-2-recomp",
  title: "Metal Gear Acid 2 (Recomp)",
  game: "Metal Gear Acid 2",
  developers: ["Tzeentchnet"],
  publisher: "Konami",
  originalYear: 2005,
  portType: "recompilation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.1", date: "2026-11-27" },
  sources: ["https://github.com/Tzeentchnet/MetalGearAcid2-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation Portable"],
  summary:
    "Metal Gear Acid 2 is a 2005 strategy video game published by Konami for PlayStation Portable.",
  summaryEs: "Metal Gear Acid 2 es un videojuego de estrategia de 2005 publicado por Konami para PlayStation Portable.",
  notes: "Fan-made recompilation of Metal Gear Acid 2. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Metal Gear Acid 2. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/metal-gear-acid-2.svg",
    alt: "Metal Gear Acid 2 (generated cover)",
    credit: "OpenPortsGames",
  },
};
