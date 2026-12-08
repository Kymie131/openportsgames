import type { Port } from "@/lib/ports/schema";

export const scarfaceWorldIsYoursRecomp: Port = {
  schema: "port",
  id: "scarface-world-is-yours-recomp",
  title: "Scarface: The World Is Yours (Recomp)",
  game: "Scarface: The World Is Yours",
  developers: ["efm-games"],
  publisher: "Sierra Entertainment",
  originalYear: 2006,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.3.2", date: "2026-11-21" },
  sources: ["https://github.com/efm-games/scarface-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox"],
  summary:
    "Scarface: The World Is Yours is a 2006 action-adventure game developed by Radical Entertainment and published by Sierra Entertainment. Tony Montana rebuilds his empire.",
  summaryEs:
    "Scarface: The World Is Yours es un juego de acción y aventura de 2006 desarrollado por Radical Entertainment y publicado por Sierra Entertainment. Tony Montana reconstruye su imperio.",
  notes: "Xbox static recompilation for Windows. Requires your own copy.",
  notesEs: "Recompilación estática de Xbox para Windows. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/scarface-the-world-is-yours.svg",
    alt: "Scarface: The World Is Yours (generated cover)",
    credit: "OpenPortsGames",
  },
};
