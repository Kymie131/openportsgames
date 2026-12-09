import type { Port } from "@/lib/ports/schema";

export const theLordsOfMidnightGba: Port = {
  schema: "port",
  id: "the-lords-of-midnight-gba",
  title: "The Lords of Midnight (GBA)",
  game: "The Lords of Midnight",
  developers: ["Quirky"],
  publisher: "Beyond Software",
  originalYear: 1984,
  portType: "reimplementation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: "1.4", date: "2005-05-28" },
  sources: ["https://www.geocities.ws/quirky_2k1/index.html"],
  license: { spdx: "NOASSERTION", note: "mixed/freeware; no SPDX license in the repository" },
  verified: false,

  sourceDead: true,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["ZX Spectrum"],
  summary:
    "The Lords of Midnight is a 1984 strategy adventure by Mike Singleton, published by Beyond Software for the ZX Spectrum. Luxor must unite the lords of Midnight and destroy Doomdark's Ice Crown.",
  summaryEs:
    "The Lords of Midnight es una aventura estratégica de 1984 creada por Mike Singleton y publicada por Beyond Software para ZX Spectrum. Luxor debe unir a los señores de Midnight y destruir la Corona de Hielo de Doomdark.",
  notes:
    "GBA remake of the ZX Spectrum classic. It keeps the first-person exploration, character recruitment, night cycle and strategic map, with a GBA-friendly menu and save system. Version 1.4 is the final release.",
  notesEs:
    "Remake para GBA del clásico de ZX Spectrum. Conserva la exploración en primera persona, el reclutamiento de personajes, el ciclo de noche y el mapa estratégico, con menús y guardado adaptados a GBA. La versión 1.4 es la release final.",
  cover: {
    src: "https://openportsgames.com/covers/generated/the-lords-of-midnight.svg",
    alt: "The Lords of Midnight (generated cover)",
    credit: "OpenPortsGames",
  },
};
