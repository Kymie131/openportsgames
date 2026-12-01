import type { Port } from "@/lib/ports/schema";

export const wwe2k15Pc: Port = {
  schema: "port",
  id: "wwe-2k15-pc",
  title: "WWE 2K15 (PC)",
  game: "WWE 2K15",
  developers: ["iMrBurn"],
  publisher: "2K Sports",
  originalYear: 2014,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.5.0-beta", date: "2026-11-23" },
  sources: ["https://github.com/iMrBurn/wwe2k15-pc"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "WWE 2K15 is a 2014 professional wrestling game developed by Yuke's and Visual Concepts and published by 2K Sports. It features the WWE roster and career mode.",
  summaryEs:
    "WWE 2K15 es un juego de lucha libre profesional de 2014 desarrollado por Yuke's y Visual Concepts y publicado por 2K Sports. Incluye la plantilla de WWE y modo carrera.",
  notes:
    "Native Windows x64 recompilation of the Xbox 360 version. Requires your own copy of the game.",
  notesEs:
    "Recompilación nativa x64 para Windows de la versión de Xbox 360. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/wwe-2k15.svg",
    alt: "WWE 2K15 (generated cover)",
    credit: "OpenPortsGames",
  },
};
