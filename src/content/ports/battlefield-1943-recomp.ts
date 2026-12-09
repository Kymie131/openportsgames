import type { Port } from "@/lib/ports/schema";

export const battlefield1943Recomp: Port = {
  schema: "port",
  id: "battlefield-1943-recomp",
  title: "Battlefield 1943 (Recomp)",
  game: "Battlefield 1943",
  developers: ["papand7"],
  publisher: "Electronic Arts",
  originalYear: 2009,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.4.5", date: "2026-12-03" },
  sources: ["https://github.com/papand7/Battlefield-1943-BC-Recompilation"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox 360"],
  summary:
    "Battlefield 1943 is a 2009 online first-person shooter developed by DICE and published by Electronic Arts. It returns to the Pacific theater of World War II.",
  summaryEs:
    "Battlefield 1943 es un shooter en primera persona online de 2009 desarrollado por DICE y publicado por Electronic Arts. Vuelve al frente del Pacífico de la Segunda Guerra Mundial.",
  notes: "Native Windows recompilation of the Xbox 360 game. Requires your own copy.",
  notesEs: "Recompilación nativa para Windows del juego de Xbox 360. Requiere tu propia copia.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/af/Battlefield_1943_Coverart.png",
    alt: "Battlefield 1943 (box art)",
    credit: "Wikipedia",
  },
};
