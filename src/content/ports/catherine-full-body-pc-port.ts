import type { Port } from "@/lib/ports/schema";

export const catherineFullBodyPcPort: Port = {
  schema: "port",
  id: "catherine-full-body-pc-port",
  title: "Catherine: Full Body (PC Port)",
  game: "Catherine: Full Body",
  developers: ["ThreeToucansInATrenchcoat"],
  publisher: "Atlus",
  originalYear: 2019,
  portType: "source-port",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "2.0.5.1", date: "2026-12-17" },
  sources: ["https://github.com/ThreeToucansInATrenchcoat/catherinefullbody"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Catherine: Full Body is a 2019 puzzle video game published by Atlus for Nintendo Switch.",
  summaryEs: "Catherine: Full Body es un videojuego de puzles de 2019 publicado por Atlus para Nintendo Switch.",
  notes: "Fan-made source port of Catherine: Full Body. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: port del código fuente de Catherine: Full Body. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/catherine-full-body.svg",
    alt: "Catherine: Full Body (generated cover)",
    credit: "OpenPortsGames",
  },
};
