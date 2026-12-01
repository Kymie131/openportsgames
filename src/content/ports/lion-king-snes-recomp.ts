import type { Port } from "@/lib/ports/schema";

export const lionKingSnesRecomp: Port = {
  schema: "port",
  id: "lion-king-snes-recomp",
  title: "The Lion King (SNES Recomp)",
  game: "The Lion King",
  developers: ["kinduff"],
  publisher: "Virgin Interactive",
  originalYear: 1994,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3.5", date: "2026-11-02" },
  sources: ["https://github.com/kinduff/TLKRecomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Super Nintendo"],
  summary:
    "The Lion King is a 1994 platformer developed by Westwood Studios and published by Virgin Interactive. It adapts the Disney film across side-scrolling levels.",
  summaryEs:
    "The Lion King es un plataformas de 1994 desarrollado por Westwood Studios y publicado por Virgin Interactive. Adapta la película de Disney en niveles de desplazamiento lateral.",
  notes: "Static recompilation of the SNES game with snesrecomp. Requires your own ROM.",
  notesEs: "Recompilación estática del juego de SNES con snesrecomp. Requiere tu propia ROM.",
  cover: {
    src: "https://openportsgames.com/covers/generated/the-lion-king.svg",
    alt: "The Lion King (generated cover)",
    credit: "OpenPortsGames",
  },
};
