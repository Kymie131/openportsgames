import type { Port } from "@/lib/ports/schema";

export const ridgeRacerPspRecomp: Port = {
  schema: "port",
  id: "ridge-racer-psp-recomp",
  title: "Ridge Racer (PSP Recomp)",
  game: "Ridge Racer",
  developers: ["SpeedyJustice2"],
  publisher: "Namco",
  originalYear: 2004,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/SpeedyJustice2/Ridge-Racer-PSP-Static-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation Portable"],
  summary:
    "Ridge Racer is a 2004 racing game developed and published by Namco for the PlayStation Portable. It launched with the PSP and features arcade-style drift racing.",
  summaryEs:
    "Ridge Racer es un juego de carreras de 2004 desarrollado y publicado por Namco para PlayStation Portable. Salió con la PSP y ofrece carreras arcade con derrapes.",
  notes:
    "Fan-made static recompilation of the PSP game for Windows. Latest build: beta1.4. Requires your own copy.",
  notesEs:
    "Recompilación estática hecha por fans del juego de PSP para Windows. Última build: beta1.4. Requiere tu propia copia.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Boxarts/Ridge%20Racer%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Ridge Racer (box art)",
    credit: "libretro",
  },
};
