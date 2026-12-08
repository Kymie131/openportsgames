import type { Port } from "@/lib/ports/schema";

export const starWarsKnightsOfTheOldRepublicKotorRecomp: Port = {
  schema: "port",
  id: "star-wars-knights-of-the-old-republic-kotor-recomp",
  title: "Star Wars: Knights of the Old Republic (kotor-recomp)",
  game: "Star Wars: Knights of the Old Republic",
  developers: ["sp00nznet"],
  publisher: "LucasArts",
  originalYear: 2003,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.0", date: "2026-10-24" },
  sources: ["https://github.com/sp00nznet/kotor-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox"],
  summary:
    "Star Wars: Knights of the Old Republic is a 2003 role-playing video game published by LucasArts for Xbox.",
  summaryEs: "Star Wars: Knights of the Old Republic es un videojuego de rol de 2003 publicado por LucasArts para Xbox.",
  notes: "Fan-made recompilation of Star Wars: Knights of the Old Republic. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Star Wars: Knights of the Old Republic. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/star-wars-knights-of-the-old-republic.svg",
    alt: "Star Wars: Knights of the Old Republic (generated cover)",
    credit: "OpenPortsGames",
  },
};
