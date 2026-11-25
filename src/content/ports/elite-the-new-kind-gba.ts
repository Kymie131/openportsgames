import type { Port } from "@/lib/ports/schema";

export const eliteTheNewKindGba: Port = {
  schema: "port",
  id: "elite-the-new-kind-gba",
  title: "Elite: The New Kind (GBA)",
  game: "Elite",
  developers: ["Quirky"],
  publisher: "Acornsoft",
  originalYear: 1984,
  portType: "source-port",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: "1.7.1", date: "2005-12-30" },
  sources: ["https://github.com/neozeed/newkindgba-1.7.1"],
  license: { spdx: "NOASSERTION", note: "mixed; no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Other"],
  summary:
    "Elite is a 1984 space trading and combat simulator by David Braben and Ian Bell, published by Acornsoft. The player pilots a ship, trades cargo, fights pirates and upgrades through eight galaxies.",
  summaryEs:
    "Elite es un simulador de comercio y combate espacial de 1984 creado por David Braben e Ian Bell y publicado por Acornsoft. El jugador pilota una nave, comercia, lucha contra piratas y progresa por ocho galaxias.",
  notes:
    "GBA port of Elite: The New Kind, Christian Pinder's reverse-engineered PC version. It keeps the trading, combat and ranking systems, drops some graphical options and adds a mission and ships from Elite A.",
  notesEs:
    "Port para GBA de Elite: The New Kind, la versión de PC reconstruida por Christian Pinder. Conserva el comercio, el combate y los rangos, elimina algunas opciones gráficas y añade una misión y naves de Elite A.",
  cover: {
    src: "https://openportsgames.com/covers/generated/elite.svg",
    alt: "Elite (generated cover)",
    credit: "OpenPortsGames",
  },
};
