import type { Port } from "@/lib/ports/schema";

export const doomEternalRecomp: Port = {
  schema: "port",
  id: "doom-eternal-recomp",
  title: "DOOM Eternal (Recomp)",
  game: "DOOM Eternal",
  developers: ["NightSightProductions"],
  publisher: "Bethesda Softworks",
  originalYear: 2020,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["macos"],
  status: "beta",
  release: { version: "1.0.0", date: "2026-12-05" },
  sources: ["https://github.com/NightSightProductions/DOOM-Eternal-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Switch"],
  summary:
    "DOOM Eternal is a 2020 shooter video game published by Bethesda Softworks for Nintendo Switch.",
  summaryEs: "DOOM Eternal es un videojuego de disparos de 2020 publicado por Bethesda Softworks para Nintendo Switch.",
  notes: "Fan-made recompilation of DOOM Eternal. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de DOOM Eternal. Requiere tu propia copia del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/9d/Cover_Art_of_Doom_Eternal.png",
    alt: "DOOM Eternal (box art)",
    credit: "Wikipedia",
  },
};
