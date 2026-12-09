import type { Port } from "@/lib/ports/schema";

export const eliteAgb: Port = {
  schema: "port",
  id: "elite-agb",
  title: "Elite AGB",
  game: "Elite",
  developers: ["Quirky"],
  publisher: "Acornsoft",
  originalYear: 1984,
  portType: "reimplementation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "beta",
  release: { version: "0.5.2", date: "2007-04-15" },
  sources: ["https://www.geocities.ws/quirky_2k1/index.html"],
  license: { spdx: "NOASSERTION", note: "mixed/freeware; no SPDX license in the repository" },
  verified: false,

  sourceDead: true,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Other"],
  summary:
    "Elite is a 1984 space trading and combat simulator by David Braben and Ian Bell, published by Acornsoft. The player trades cargo, fights pirates and upgrades a ship across eight galaxies.",
  summaryEs:
    "Elite es un simulador de comercio y combate espacial de 1984 creado por David Braben e Ian Bell y publicado por Acornsoft. El jugador comercia, lucha contra piratas y mejora su nave por ocho galaxias.",
  notes:
    "GBA re-interpretation of Elite A, Angus Duggan's expanded version of Elite. It reproduces the trading, combat, ranking and galaxy systems with a GBA-specific interface; version 0.5.2 is the last public build.",
  notesEs:
    "Reinterpretación para GBA de Elite A, la versión ampliada de Elite de Angus Duggan. Reproduce el comercio, el combate, los rangos y las galaxias con una interfaz adaptada a GBA; la versión 0.5.2 es la última build pública.",
  cover: {
    src: "https://openportsgames.com/covers/generated/elite.svg",
    alt: "Elite (generated cover)",
    credit: "OpenPortsGames",
  },
};
