import type { Port } from "@/lib/ports/schema";

export const armsRearmed: Port = {
  schema: "port",
  id: "arms-rearmed",
  title: "ARMS Rearmed",
  game: "ARMS",
  developers: ["VirtuaQuest"],
  publisher: "Nintendo",
  originalYear: 2017,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.1.5", date: "2026-11-24" },
  sources: ["https://github.com/VirtuaQuest/Arms-Rearmed"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo Switch"],
  summary:
    "ARMS is a 2017 fighting game developed by Nintendo EPD and published by Nintendo for the Nintendo Switch. Fighters with extendable arms battle in 3D arenas.",
  summaryEs:
    "ARMS es un juego de lucha de 2017 desarrollado por Nintendo EPD y publicado por Nintendo para Nintendo Switch. Luchadores con brazos extensibles combaten en arenas 3D.",
  notes: "Static recompilation of the Switch game. Early alpha; requires your own copy.",
  notesEs: "Recompilación estática del juego de Switch. Alfa temprana; requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/arms.svg",
    alt: "ARMS (generated cover)",
    credit: "OpenPortsGames",
  },
};
