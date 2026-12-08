import type { Port } from "@/lib/ports/schema";

export const cadenceOfHyruleHylianMelodies: Port = {
  schema: "port",
  id: "cadence-of-hyrule-hylian-melodies",
  title: "Cadence of Hyrule (Hylian Melodies)",
  game: "Cadence of Hyrule",
  developers: ["Dewey-Wilkerson"],
  publisher: "Nintendo",
  originalYear: 2019,
  portType: "recompilation",
  genre: "music",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["linux"],
  status: "beta",
  release: { version: "0.4.0", date: "2026-11-21" },
  sources: ["https://github.com/Dewey-Wilkerson/Hylian-Melodies"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Cadence of Hyrule is a 2019 music video game published by Nintendo for Nintendo Switch.",
  summaryEs: "Cadence of Hyrule es un videojuego de música de 2019 publicado por Nintendo para Nintendo Switch.",
  notes: "Fan-made recompilation of Cadence of Hyrule. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Cadence of Hyrule. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/cadence-of-hyrule.svg",
    alt: "Cadence of Hyrule (generated cover)",
    credit: "OpenPortsGames",
  },
};
