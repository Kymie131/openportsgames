import type { Port } from "@/lib/ports/schema";

export const doomdarksRevengeGba: Port = {
  schema: "port",
  id: "doomdarks-revenge-gba",
  title: "Doomdark's Revenge (GBA)",
  game: "Doomdark's Revenge",
  developers: ["Quirky"],
  publisher: "Beyond Software",
  originalYear: 1984,
  portType: "reimplementation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: "1.1", date: "2006-11-26" },
  sources: ["https://www.geocities.ws/quirky_2k1/index.html"],
  license: { spdx: "NOASSERTION", note: "mixed/freeware; no SPDX license in the repository" },
  verified: false,  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["ZX Spectrum"],
  summary:
    "Doomdark's Revenge is a 1984 strategy adventure by Mike Singleton, published by Beyond Software for the ZX Spectrum. It is the sequel to The Lords of Midnight and follows Luxor across the frozen wastes of Icemark.",
  summaryEs:
    "Doomdark's Revenge es una aventura estratégica de 1984 creada por Mike Singleton y publicada por Beyond Software para ZX Spectrum. Es la secuela de The Lords of Midnight y sigue a Luxor por los páramos helados de Icemark.",
  notes:
    "GBA remake by Quirky based on the ZX Spectrum original. It keeps the character recruitment, terrain movement, mist and night mechanics, with GBA controls and a save menu. Version 1.1 is the final release.",
  notesEs:
    "Remake para GBA de Quirky basado en el original de ZX Spectrum. Conserva el reclutamiento de personajes, el movimiento por terrenos, la niebla y el ciclo de noche, con controles y guardado de GBA. La versión 1.1 es la release final.",
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/89/DoomdarksRevengecover.jpg",
    alt: "Doomdark's Revenge (box art)",
    credit: "Wikipedia",
  },
};
