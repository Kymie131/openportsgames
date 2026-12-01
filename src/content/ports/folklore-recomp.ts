import type { Port } from "@/lib/ports/schema";

export const folkloreRecomp: Port = {
  schema: "port",
  id: "folklore-recomp",
  title: "Folklore Recomp",
  game: "Folklore",
  developers: ["Mava-b"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2007,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.64", date: "2026-11-12" },
  sources: ["https://github.com/Mava-b/folklore-decomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 3"],
  summary:
    "Folklore is a 2007 action-adventure game developed by Game Republic and published by Sony Computer Entertainment for PlayStation 3. Ellen and Keats explore the Netherworld to uncover a mystery.",
  summaryEs:
    "Folklore es un juego de acción y aventura de 2007 desarrollado por Game Republic y publicado por Sony Computer Entertainment para PlayStation 3. Ellen y Keats exploran el Inframundo para resolver un misterio.",
  notes:
    "Native Windows recompilation of the PS3 game with ps3recomp. Requires your own copy of the game.",
  notesEs:
    "Recompilación nativa para Windows del juego de PS3 con ps3recomp. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/folklore.svg",
    alt: "Folklore (generated cover)",
    credit: "OpenPortsGames",
  },
};
